# Design Document: MERN Student CRUD

## Overview

The MERN Student CRUD system is a full-stack web application for managing student records. It consists of two independently runnable processes:

- **Server**: A Node.js + Express REST API that connects to a local MongoDB instance and exposes CRUD endpoints under `/students`.
- **Client**: A React single-page application that communicates with the Server via Axios and renders a form + list UI for managing students.

The two processes communicate over HTTP. The Server runs on port 5000; the Client is served by the Vite/CRA dev server (typically port 3000 or 5173). CORS is enabled on the Server so the browser does not block cross-origin requests.

---

## Architecture

```mermaid
graph TD
    subgraph Browser
        A[React App]
        A --> B[StudentForm Component]
        A --> C[StudentList Component]
    end

    subgraph Server [Node.js / Express :5000]
        D[Express Router /students]
        E[Student Controller]
        F[Student Model - Mongoose]
    end

    subgraph Database [MongoDB :27017/studentsDB]
        G[(students collection)]
    end

    B -- Axios HTTP --> D
    C -- Axios HTTP --> D
    D --> E
    E --> F
    F --> G
```

**Request flow:**
1. User interacts with `StudentForm` or `StudentList` in the browser.
2. The component calls an Axios helper function that issues an HTTP request to the Express API.
3. The Express router delegates to a controller function.
4. The controller uses the Mongoose `Student` model to read/write MongoDB.
5. The response travels back through the same chain and the React state is updated, re-rendering the UI.

---

## Components and Interfaces

### Backend

#### `server.js` (entry point)
- Imports Express, Mongoose, CORS, and the student router.
- Calls `mongoose.connect('mongodb://localhost:27017/studentsDB')`.
- Logs success or error and exits on failure.
- Mounts the student router at `/students`.
- Listens on port 5000.

#### `routes/studentRoutes.js`
| Method | Path | Handler |
|--------|------|---------|
| POST | `/students/add` | `createStudent` |
| GET | `/students/all` | `getAllStudents` |
| PUT | `/students/update/:id` | `updateStudent` |
| DELETE | `/students/delete/:id` | `deleteStudent` |

#### `controllers/studentController.js`
- `createStudent(req, res)` — validates body, saves new Student, returns 201 or 400.
- `getAllStudents(req, res)` — fetches all documents, returns 200.
- `updateStudent(req, res)` — finds by id, updates, returns 200 or 404.
- `deleteStudent(req, res)` — finds by id, deletes, returns 200 or 404.

#### `models/Student.js`
Mongoose schema with three required String fields: `name`, `email`, `callNumber`.

---

### Frontend

#### `App.jsx`
- Holds the top-level `students` state array and `editingStudent` state (null or a student object).
- Provides `fetchStudents`, `handleAdd`, `handleUpdate`, `handleDelete`, `handleEdit` callbacks.
- Renders `<StudentForm>` and `<StudentList>`.

#### `components/StudentForm.jsx`
Props:
- `onSubmit(studentData)` — called when the form is submitted.
- `editingStudent` — null (add mode) or a student object (edit mode).
- `onCancelEdit()` — resets edit state.

Behaviour:
- Controlled inputs for `name`, `email`, `callNumber`.
- Submit button label switches between "Add Student" and "Update Student" based on `editingStudent`.
- Clears all fields after successful submission.

#### `components/StudentList.jsx`
Props:
- `students` — array of student objects.
- `onEdit(student)` — triggers edit flow.
- `onDelete(id)` — triggers delete flow.

Behaviour:
- Renders a card per student showing `name`, `email`, `callNumber`.
- Each card has an Edit button (blue) and a Delete button (red).
- Displays an empty-state message when the array is empty.

#### `api/studentApi.js`
Thin Axios wrapper:
```js
const BASE = 'http://localhost:5000/students';
export const addStudent    = (data) => axios.post(`${BASE}/add`, data);
export const getStudents   = ()     => axios.get(`${BASE}/all`);
export const updateStudent = (id, data) => axios.put(`${BASE}/update/${id}`, data);
export const deleteStudent = (id)   => axios.delete(`${BASE}/delete/${id}`);
```

---

## Data Models

### MongoDB Document — `students` collection

```json
{
  "_id": "ObjectId (auto-generated)",
  "name": "string (required)",
  "email": "string (required)",
  "callNumber": "string (required)",
  "__v": 0
}
```

### Mongoose Schema

```js
const studentSchema = new mongoose.Schema({
  name:       { type: String, required: true },
  email:      { type: String, required: true },
  callNumber: { type: String, required: true },
});
```

### API Request / Response shapes

**POST /students/add**
- Request body: `{ name, email, callNumber }`
- Success (201): saved student document
- Error (400): `{ error: "..." }`

**GET /students/all**
- Success (200): `[ ...studentDocuments ]`

**PUT /students/update/:id**
- Request body: `{ name?, email?, callNumber? }`
- Success (200): updated student document
- Error (404): `{ error: "Student not found" }`

**DELETE /students/delete/:id**
- Success (200): `{ message: "Student deleted successfully" }`
- Error (404): `{ error: "Student not found" }`

---

