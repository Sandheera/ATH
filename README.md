# Athukorala Water Supplies website

Open this folder in VS Code and use two terminals.

## 1. Backend (Python)
    cd backend
    python -m venv .venv
    .venv\Scripts\activate
    pip install -r requirements.txt
    python app.py

## 2. Frontend
    cd frontend
    python -m http.server 5500

Then open http://localhost:5500

## See customer requests (PowerShell)
Before `python app.py`, set a password:

    $env:ADMIN_KEY="choose-a-long-password"

In another PowerShell terminal:

    Invoke-RestMethod http://localhost:5000/api/quotes -Headers @{"X-Admin-Key"="choose-a-long-password"}

## Contact form email
Set these values in PowerShell before starting `python app.py`. The recipient is fixed to `athukoralawatersuppliers@gmail.com`; use a Gmail app password, not the normal account password.

    $env:SMTP_HOST="smtp.gmail.com"
    $env:SMTP_PORT="587"
    $env:SMTP_USER="athukoralawatersuppliers@gmail.com"
    $env:SMTP_PASSWORD="your-gmail-app-password"
    $env:SMTP_FROM="athukoralawatersuppliers@gmail.com"

If SMTP settings are missing or invalid, the form reports that email delivery is unavailable and the request is not falsely marked as sent.

## Your photos
Put a large photo at frontend/images/hero.jpg and it replaces the drawing.
For other pictures, add the photo to images/ and change the file name in index.html.
