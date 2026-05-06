# ClassPulse - Smart Attendance & IoT Temperature Monitoring System

ClassPulse is a cloud-based student attendance and IoT temperature monitoring system.

The project allows students to submit their attendance through a web interface, while administrators can view attendance records from a dedicated dashboard. It also includes an ESP32 microcontroller connected to a DHT22 temperature sensor. The sensor readings are sent to the cloud, stored in a database, and displayed live on the website.

## Live Demo

http://classpulse.s3-website-us-east-1.amazonaws.com

## Project Idea

The main idea of ClassPulse is to combine a simple attendance system with an IoT monitoring feature using AWS cloud services. Students enter their name, email, section, and student number. The data is sent to the backend through an API and stored in DynamoDB. Doctors or administrators can then view the attendance records from the admin dashboard.

For the IoT part, an ESP32 board reads temperature data from a DHT22 sensor and sends it to the cloud. The latest reading is retrieved by the website and displayed in a live temperature monitoring section.

## My Role - Mohamed Ahmed Mohamed

My main contribution was focused on **Cloud, Backend, and System Integration**.

I worked on:

- Building and configuring AWS API Gateway endpoints.
- Creating and modifying AWS Lambda functions for attendance and temperature data.
- Connecting Lambda functions to DynamoDB tables.
- Handling CORS configuration to allow the frontend to communicate with the APIs.
- Understanding, adjusting, and preparing frontend/API logic to fit the cloud architecture.
- Understanding and adapting the microcontroller code so it can send sensor data to the cloud.
- Hosting the static website on Amazon S3.
- Integrating the frontend, backend, database, and IoT device into one working system.

## Technologies Used

- HTML
- CSS
- JavaScript
- Python
- AWS S3
- AWS API Gateway
- AWS Lambda
- Amazon DynamoDB
- ESP32
- DHT22 Sensor
- Arduino IDE

## AWS Services Used

| Service | Purpose |
|---|---|
| Amazon S3 | Hosting the static website |
| API Gateway | Creating HTTP endpoints for attendance and temperature APIs |
| AWS Lambda | Backend logic for saving and retrieving data |
| Amazon DynamoDB | Storing attendance and temperature records |

## Main Features

- Student attendance submission form.
- Attendance data stored in DynamoDB.
- Admin dashboard for viewing attendance records.
- Searchable attendance records.
- ESP32 and DHT22 temperature sensor integration.
- Live temperature display on the website.
- Temperature data stored in DynamoDB.
- Serverless backend using AWS Lambda and API Gateway.
- Static website hosting using Amazon S3.

## System Architecture

```text
Student / Admin Browser
        |
        v
Amazon S3 Static Website
        |
        v
API Gateway
   |             |
   v             v
Attendance      Temperature
Lambda          Lambda
   |             |
   v             v
DynamoDB        DynamoDB
attendance      patients

ESP32 + DHT22 Sensor
        |
        v
API Gateway -> Temperature Lambda -> DynamoDB
```

## Database Design

### Attendance Table

Table name: `attendance`

| Attribute | Description |
|---|---|
| student_number | Student ID or number |
| timestamp | Date and time of attendance submission |
| name | Student name |
| email | Student email |
| section | Student section |
| status | Attendance status, saved as PRESENT |

### Temperature Table

Table name: `patients`

| Attribute | Description |
|---|---|
| patient_id | Device or patient identifier |
| timestamp | Date and time of sensor reading |
| temperature | Temperature value from DHT22 |
| status | normal or alert based on temperature |

## Backend Lambda Functions

The project uses two Lambda functions:

1. `attendance_lambda.py`
   - Handles attendance form submissions.
   - Saves student attendance data to DynamoDB.
   - Retrieves attendance records for the admin dashboard.

2. `temperature_lambda.py`
   - Receives temperature data from the ESP32.
   - Saves temperature readings to DynamoDB.
   - Retrieves the latest temperature reading for the live website card.

## Project Structure

```text
classpulse-smart-attendance-iot
├── backend
│   ├── attendance_lambda.py
│   └── temperature_lambda.py
├── docs
│   └── ClassPulse_Project_Report.pdf
├── frontend
│   └── README.md
├── iot
│   └── esp32_dht22_temperature.ino
├── original-submission
│   └── ClassPulse_original_frontend_files.rar
├── screenshots
│   ├── 01-attendance-page.png
│   ├── 02-temperature-monitoring-page.png
│   ├── 03-admin-dashboard.png
│   ├── 04-dynamodb-attendance-table.png
│   ├── 05-dynamodb-temperature-table.png
│   ├── 06-api-gateway-resources.png
│   └── 07-esp32-dht22-circuit-and-code.png
├── GITHUB_DESCRIPTION.txt
├── LINKEDIN_POST.md
├── README.md
└── .gitignore
```

## Team Members

| Name | Section Number | Responsibility |
|---|---:|---|
| Mohamed Alshazly Abdalaziz | 57 | UI/UX Design |
| Mazen AbdElmonsef | 54 | Microcontroller |
| Omar Mohamed Arafat | 51 | Microcontroller |
| Kyrellos Hany Said | 53 | Cloud / Backend |
| Mohamed Ahmed Mohamed | 55 | Cloud / Backend / System Integration |
| Ali Ayman Mohamed | 48 | Frontend Development |

## Screenshots

### Attendance Page

![Attendance Page](screenshots/01-attendance-page.png)

### Temperature Monitoring Page

![Temperature Monitoring](screenshots/02-temperature-monitoring-page.png)

### Admin Dashboard

![Admin Dashboard](screenshots/03-admin-dashboard.png)

### DynamoDB Attendance Table

![DynamoDB Attendance](screenshots/04-dynamodb-attendance-table.png)

### DynamoDB Temperature Table

![DynamoDB Temperature](screenshots/05-dynamodb-temperature-table.png)

### API Gateway Resources

![API Gateway](screenshots/06-api-gateway-resources.png)

### ESP32 + DHT22 Circuit

![ESP32 DHT22](screenshots/07-esp32-dht22-circuit-and-code.png)

## Security Note

Before uploading to GitHub, make sure not to include any private data such as:

- Wi-Fi passwords
- AWS access keys
- Real private API keys
- Sensitive student records

The ESP32 code in this repository uses placeholders for Wi-Fi credentials and API endpoint values.

## Conclusion

ClassPulse demonstrates a practical integration between a web application, cloud backend, database, and IoT device. It applies serverless cloud concepts using AWS services and shows how real-time data can be collected, stored, and displayed through a complete system.
