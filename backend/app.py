import os
import smtplib
import sqlite3
from contextlib import closing
from email.message import EmailMessage
from pathlib import Path

from flask import Flask, jsonify, request
from flask_cors import CORS

DB = Path(__file__).with_name("quotes.db")
SERVICES = {"Water supply", "Piling mud transport"}

app = Flask(__name__)
CORS(app, origins=os.getenv("FRONTEND_ORIGINS", "http://localhost:5500,http://127.0.0.1:5500,http://localhost:5501,http://127.0.0.1:5501").split(","))


def query(sql, args=()):
    with closing(sqlite3.connect(DB)) as con, con:
        con.row_factory = sqlite3.Row
        return [dict(row) for row in con.execute(sql, args).fetchall()]


query("""CREATE TABLE IF NOT EXISTS quotes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL, phone TEXT NOT NULL, service TEXT NOT NULL,
    message TEXT, created TEXT DEFAULT CURRENT_TIMESTAMP)""")


def send_quote_email(name, phone, service, message):
    smtp_host = os.getenv("SMTP_HOST")
    smtp_port = int(os.getenv("SMTP_PORT", "587"))
    smtp_user = os.getenv("SMTP_USER")
    smtp_password = os.getenv("SMTP_PASSWORD")
    smtp_from = os.getenv("SMTP_FROM", smtp_user or "")

    if not smtp_host or not smtp_user or not smtp_password:
        raise RuntimeError("SMTP email settings are not configured")

    email = EmailMessage()
    email["From"] = smtp_from
    email["To"] = "athukoralawatersuppliers@gmail.com"
    email["Subject"] = f"New quotation request: {service}"
    email.set_content(
        "A new quotation request was submitted from the website.\n\n"
        f"Name: {name}\n"
        f"Phone: {phone}\n"
        f"Service: {service}\n"
        f"Details: {message or '-'}\n"
    )

    with smtplib.SMTP(smtp_host, smtp_port, timeout=20) as server:
        server.ehlo()
        server.starttls()
        server.login(smtp_user, smtp_password)
        server.send_message(email)


@app.post("/api/quotes")
def create_quote():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Send JSON data"), 400
    name, phone, service, message = (str(data.get(k, "")).strip() for k in ("name", "phone", "service", "message"))
    if not name or len(name) > 100 or not 9 <= len(phone) <= 20 or service not in SERVICES or len(message) > 1000:
        return jsonify(error="Check your name, phone number and service"), 400
    query("INSERT INTO quotes (name, phone, service, message) VALUES (?, ?, ?, ?)", (name, phone, service, message))
    try:
        send_quote_email(name, phone, service, message)
    except Exception as error:
        app.logger.error("Quotation email failed: %s", error)
        return jsonify(error="Request saved, but email delivery is not configured. Please call 077 545 3007."), 503
    return jsonify(ok=True), 201


@app.get("/api/quotes")
def list_quotes():
    key = os.getenv("ADMIN_KEY")
    if not key or request.headers.get("X-Admin-Key") != key:
        return jsonify(error="Not allowed"), 401
    return jsonify(query("SELECT * FROM quotes ORDER BY id DESC"))


if __name__ == "__main__":
    app.run(port=5000)
