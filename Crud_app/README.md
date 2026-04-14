# Student Management System — MERN CRUD App

A simple web app to Add, View, Edit, and Delete student records using the MERN stack.

---

## What is MERN?

| Letter | Technology | Role |
|--------|-----------|------|
| M | MongoDB | Database — stores student data |
| E | Express.js | Backend framework — handles API requests |
| R | React.js | Frontend — what the user sees in the browser |
| N | Node.js | Runtime — runs the backend JavaScript code |

---

## Project Structure

```
Crud_app/
├── backend/                  ← Server side (Node + Express + MongoDB)
│   ├── server.js             ← Starts the server on port 5000
│   ├── config/db.js          ← Connects to MongoDB
│   ├── models/Student.js     ← Defines student data shape
│   ├── controllers/          ← CRUD logic (add, get, update, delete)
│   └── routes/               ← API URL definitions
│
└── frontend/                 ← Client side (React)
    └── src/
        ├── App.jsx           ← Main component, holds all state
        ├── api/studentApi.js ← Axios HTTP calls to backend
        └── components/
            ├── StudentForm.jsx  ← Add / Update form
            └── StudentList.jsx  ← Displays all students
```

---

## How to Run

> You need: Node.js, MongoDB running locally, and a terminal.

**Step 1 — Start MongoDB**
Make sure MongoDB is running on your machine (use MongoDB Compass or run `net start MongoDB` on Windows).

**Step 2 — Start the Backend**
```bash
cd Crud_app/backend
npm install
node server.js
```
Expected output:
```
🚀 Server running on http://localhost:5000
✅ MongoDB Connected
```

**Step 3 — Start the Frontend**
Open a second terminal:
```bash
cd Crud_app/frontend
npm install
npm start
```
Then open `http://localhost:3000` in Chrome.

> Both terminals must stay open at the same time.

---

## API Endpoints (Backend)

| Method | URL | What it does |
|--------|-----|-------------|
| POST | `/students/add` | Add a new student |
| GET | `/students/all` | Get all students |
| PUT | `/students/update/:id` | Update a student by ID |
| DELETE | `/students/delete/:id` | Delete a student by ID |

---

## How Data Flows

```
User fills form in Browser
        ↓
React (Axios) sends HTTP request
        ↓
Express (Node.js) receives request on port 5000
        ↓
Mongoose saves/reads data in MongoDB
        ↓
Response sent back to React
        ↓
UI updates automatically (no page reload)
```

---

## Student Data Fields

Each student record has 3 fields:

| Field | Type | Example |
|-------|------|---------|
| name | Text | Ali Hassan |
| email | Email | ali@gmail.com |
| callNumber | Text | 0300-1234567 |

MongoDB also auto-generates a unique `_id` for each record.

---

## Key Concepts Explained

**useState** — React hook that stores data (like students list, form values).

**useEffect** — React hook that runs code when the page loads (used to fetch students).

**Axios** — A library that makes HTTP requests from React to the backend easy.

**Mongoose Schema** — A blueprint that defines what a student document looks like in MongoDB.

**CORS** — A setting on the backend that allows the frontend (port 3000) to talk to the backend (port 5000).

**REST API** — A standard way of building backend routes using HTTP methods (GET, POST, PUT, DELETE).

---

## Common Errors & Fixes

| Error | Cause | Fix |
|-------|-------|-----|
| Network Error (Axios) | Backend not running | Run `node server.js` in backend folder |
| MongoDB not connected | MongoDB service is off | Start MongoDB service |
| Port 3000 already in use | Another app using port | Close other apps or use a different port |
| Cannot find module | npm packages not installed | Run `npm install` in both folders |
