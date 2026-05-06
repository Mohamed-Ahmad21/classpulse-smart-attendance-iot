import json
import boto3
from decimal import Decimal
from datetime import datetime, timezone
from boto3.dynamodb.conditions import Key

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('patients')


def convert_decimal(obj):
    if isinstance(obj, Decimal):
        return float(obj)
    raise TypeError


def response(status_code, body):
    return {
        "statusCode": status_code,
        "headers": {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
        },
        "body": json.dumps(body, default=convert_decimal)
    }


def save_temperature(body):
    patient_id = str(body["patient_id"])
    temperature = Decimal(str(body["temperature"]))

    status = "alert" if temperature >= Decimal("37.5") else "normal"
    timestamp = datetime.now(timezone.utc).isoformat()

    table.put_item(Item={
        "patient_id": patient_id,
        "timestamp": timestamp,
        "temperature": temperature,
        "status": status
    })

    return response(200, {
        "message": "Temperature saved successfully",
        "patient_id": patient_id,
        "temperature": temperature,
        "status": status,
        "timestamp": timestamp
    })


def get_latest_temperature(patient_id="P001"):
    result = table.query(
        KeyConditionExpression=Key("patient_id").eq(patient_id),
        ScanIndexForward=False,
        Limit=1
    )

    items = result.get("Items", [])

    if not items:
        return response(404, {"message": "No temperature data found"})

    latest = items[0]

    return response(200, {
        "patient_id": latest["patient_id"],
        "temperature": latest["temperature"],
        "status": latest["status"],
        "timestamp": latest["timestamp"]
    })


def lambda_handler(event, context):
    try:
        print("Received event:", json.dumps(event))

        method = event.get("httpMethod")

        if method == "OPTIONS":
            return response(200, {"message": "CORS OK"})

        # Website live temperature card
        if method == "GET":
            params = event.get("queryStringParameters") or {}
            patient_id = params.get("patient_id", "P001")
            return get_latest_temperature(patient_id)

        # ESP32 temperature upload
        if method == "POST":
            body = event.get("body")

            if isinstance(body, str):
                body = json.loads(body)
            elif body is None:
                body = event

            return save_temperature(body)

        # Direct Lambda test support
        if "patient_id" in event and "temperature" in event:
            return save_temperature(event)

        return response(405, {"message": "Method not allowed"})

    except Exception as e:
        print("Error:", str(e))
        return response(500, {"error": str(e)})
