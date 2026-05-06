# Lambda Functions Overview

## Attendance Lambda

File: `backend/attendance_lambda.py`

Responsibilities:

- Accept `POST` requests from the attendance form.
- Store student attendance records in the `attendance` DynamoDB table.
- Accept `GET` requests from the admin dashboard.
- Return attendance records sorted by latest timestamp.
- Return CORS headers to allow browser requests from the S3-hosted website.

## Temperature Lambda

File: `backend/temperature_lambda.py`

Responsibilities:

- Accept `POST` requests from ESP32 carrying temperature readings.
- Store readings in the `patients` DynamoDB table.
- Mark status as `alert` if temperature is 37.5°C or higher, otherwise `normal`.
- Accept `GET` requests from the website to retrieve the latest temperature reading.
- Convert DynamoDB Decimal values into JSON-friendly numbers.
