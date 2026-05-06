/*
  ClassPulse - ESP32 + DHT22 Temperature Sender

  Purpose:
  - Read temperature from DHT22 sensor.
  - Send the temperature value to AWS API Gateway.
  - API Gateway triggers AWS Lambda.
  - Lambda stores the reading in DynamoDB.

  IMPORTANT BEFORE UPLOADING TO GITHUB:
  Keep Wi-Fi password and real API endpoint as placeholders.
*/

#include <WiFi.h>
#include <HTTPClient.h>
#include <DHT.h>

// Wi-Fi settings - replace locally only, do not commit secrets
const char* ssid = "YOUR_WIFI_NAME";
const char* password = "YOUR_WIFI_PASSWORD";

// AWS API Gateway endpoint for the temperature Lambda
const char* serverName = "YOUR_API_GATEWAY_TEMPERATURE_ENDPOINT";

// Patient / device identifier
String patient_id = "P001";

// DHT22 settings
#define DHTPIN 2
#define DHTTYPE DHT22
DHT dht(DHTPIN, DHTTYPE);

void setup() {
  Serial.begin(115200);
  dht.begin();

  WiFi.begin(ssid, password);
  Serial.print("Connecting to WiFi");

  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.print(".");
  }

  Serial.println("\nConnected to WiFi");
}

void loop() {
  float temperature = dht.readTemperature();

  if (isnan(temperature)) {
    Serial.println("Failed to read from DHT22 sensor");
    delay(5000);
    return;
  }

  if (WiFi.status() == WL_CONNECTED) {
    HTTPClient http;
    http.begin(serverName);
    http.addHeader("Content-Type", "application/json");

    String payload = "{\"patient_id\":\"" + patient_id + "\",\"temperature\":" + String(temperature, 1) + "}";

    int httpResponseCode = http.POST(payload);

    Serial.print("Temperature: ");
    Serial.println(temperature);
    Serial.print("HTTP Response code: ");
    Serial.println(httpResponseCode);

    http.end();
  } else {
    Serial.println("WiFi disconnected");
  }

  delay(5000);
}
