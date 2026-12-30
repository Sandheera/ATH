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

## Your photos
Put a large photo at frontend/images/hero.jpg and it replaces the drawing.
For other pictures, add the photo to images/ and change the file name in index.html.
