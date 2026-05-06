import json
import boto3
from datetime import datetime, timezone

dynamodb = boto3.resource("dynamodb")
table = dynamodb.Table("attendance")


def response(status_code, body):
    return {
        "statusCode": status_code,
        "headers": {
            "Access-Control-Allow-Origin": "*",
            "Access-Control-Allow-Headers": "Content-Type",
            "Access-Control-Allow-Methods": "OPTIONS,GET,POST"
        },
        "body": json.dumps(body)
    }


def lambda_handler(event, context):
    try:
        print("Received event:", json.dumps(event))

        method = event.get("httpMethod")

        if method == "OPTIONS":
            return response(200, {"message": "CORS OK"})

        # Save attendance record from website form
        if method == "POST":
            body = event.get("body")

            if isinstance(body, str):
                body = json.loads(body)
            elif body is None:
                body = event

            name = body["name"]
            email = body["email"]
            section = body["section"]
            student_number = str(body["student_number"])

            timestamp = datetime.now(timezone.utc).isoformat()

            item = {
                "student_number": student_number,
                "timestamp": timestamp,
                "name": name,
                "email": email,
                "section": section,
                "status": "PRESENT"
            }

            table.put_item(Item=item)

            return response(200, {
                "message": "Attendance saved successfully",
                "attendance": item
            })

        # Retrieve all attendance records for admin dashboard
        if method == "GET":
            result = table.scan()
            items = result.get("Items", [])
            items.sort(key=lambda x: x.get("timestamp", ""), reverse=True)

            return response(200, {"items": items})

        # Direct Lambda test support
        if "name" in event and "email" in event:
            name = event["name"]
            email = event["email"]
            section = event["section"]
            student_number = str(event["student_number"])
            timestamp = datetime.now(timezone.utc).isoformat()

            item = {
                "student_number": student_number,
                "timestamp": timestamp,
                "name": name,
                "email": email,
                "section": section,
                "status": "PRESENT"
            }

            table.put_item(Item=item)

            return response(200, {
                "message": "Attendance saved successfully",
                "attendance": item
            })

        return response(405, {"message": "Method not allowed"})

    except Exception as e:
        print("Error:", str(e))
        return response(500, {"error": str(e)})
