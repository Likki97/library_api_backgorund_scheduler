```markdown
# Library Management System

A backend and frontend project built to practice FastAPI properly — book management, login, bulk excel upload, and background processing, all connected to a real PostgreSQL database.

## What it does

- Add, view, update and delete books
- View books without logging in, but only logged in users can add, edit or delete
- Search books by author
- Upload a bunch of books at once through an excel file
- Uploaded records are checked and queued, then automatically added to the database 100 at a time, every 10 minutes, through a background job
- Dashboard shows total books and upload status

## Tech used

Backend: FastAPI, PostgreSQL, SQLAlchemy, JWT authentication, pandas for excel reading, APScheduler for background jobs.
Frontend: React, Tailwind CSS, React Router, Axios.

## Project structure

```
library_api/
├── main.py           - starts the app and connects everything
├── database.py         - connects to PostgreSQL
├── models.py             - database tables
├── schemas.py              - request and response formats
├── auth.py                   - login and password handling
├── dependencies.py             - checks who is logged in
├── scheduler.py                  - background job that runs every 10 minutes
└── routers/
    ├── users.py                    - register and login
    ├── books.py                      - book CRUD
    └── uploads.py                      - excel upload and status

frontend/src/
├── pages/Login.jsx
├── pages/Register.jsx
├── pages/Dashboard.jsx
├── pages/Books.jsx
└── pages/Upload.jsx
```

## How to run it

1. Create a PostgreSQL database called `library_db`
2. Go into `library_api`, create a virtual environment, activate it, and run:
```
pip install -r requirements.txt
```
3. Open `database.py` and put in your own postgres password
4. Run the backend:
```
uvicorn main:app --reload
```
5. In a separate terminal, go into `frontend` and run:
```
npm install
npm run dev
```
6. Open the frontend link in your browser, register an account, log in, and start using it

## Excel upload rules

The file must have exactly these columns, in this order:
```
title, author, isbn, published_year, total_copies
```
If the columns don't match exactly, the upload gets rejected with a message showing what was expected.

## Testing the background job

Uploaded records don't go into the books table right away, they wait as pending. Instead of waiting a real 10 minutes, use the `process-now` endpoint to trigger the same processing immediately.

## What's next

- Add a members and borrowing system
- Add automated tests
- Finish connecting the frontend fully
```
