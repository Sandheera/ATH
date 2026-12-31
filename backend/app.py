import os
import sqlite3
from contextlib import closing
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


@app.post("/api/quotes")
def create_quote():
    data = request.get_json(silent=True)
    if not isinstance(data, dict):
        return jsonify(error="Send JSON data"), 400
    name, phone, service, message = (str(data.get(k, "")).strip() for k in ("name", "phone", "service", "message"))
    if not name or len(name) > 100 or not 9 <= len(phone) <= 20 or service not in SERVICES or len(message) > 1000:
        return jsonify(error="Check your name, phone number and service"), 400
    query("INSERT INTO quotes (name, phone, service, message) VALUES (?, ?, ?, ?)", (name, phone, service, message))
    return jsonify(ok=True), 201


@app.get("/api/quotes")
def list_quotes():
    key = os.getenv("ADMIN_KEY")
    if not key or request.headers.get("X-Admin-Key") != key:
        return jsonify(error="Not allowed"), 401
    return jsonify(query("SELECT * FROM quotes ORDER BY id DESC"))


if __name__ == "__main__":
    app.run(port=5000)
