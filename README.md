# Athukorala Water Supplies website

This is a fully static website. No backend, database, SMTP setup or Python server is required.

## Run locally
Open the `frontend` folder in VS Code or use a static server:

    cd frontend
    python -m http.server 5501

Then open http://localhost:5501

## Contact form
The form opens the visitor's configured email app with a prefilled message addressed to `athukoralawatersuppliers@gmail.com`. The visitor reviews and sends the email manually.

## Photos
Photos are stored in `frontend/images/`. Update image file names in the HTML or replace the files while keeping their names.
