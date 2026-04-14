# Implementation Plan: MERN Student CRUD

## Overview

Implement a full MERN stack Student Management application as two independently runnable processes: a Node.js/Express REST API (port 5000) backed by MongoDB, and a React SPA (Vite) that communicates with the API via Axios. Tasks are ordered so each step builds on the previous one, ending with full integration.

## Tasks

- [x] 1. Initialize project structure
  - Create a root folder with two sub-directories: `server/` and `client/`
  - In `server/`: run `npm init -y` and install `express`, `mongoose`, `cors`, `dotenv`
  - In `client/`: scaffold a Vite + React project (`npm create vite@latest client -- --template react`) and install `axios`
  - Add a root-level `.gitignore` covering `node_modules` and `.env`
  - _Requirements: 1.1, 7.1, 7.2_

- [x] 2. Implement the backend
  - [x] 2.1 Create the Mongoose Student model
    - Create `server/models/Student.js` with a schema defining `name`, `email`, and `callNumber` as required String fields
    - Export the compiled model
    - _Requirements: 2.1, 2.2, 2.3, 2.4_

  - [x] 2.2 Implement the student controller
    - Create `server/controllers/studentController.js`
    - Implement `createStudent` — validate body, save new Student, return 201 or 400
    - Implement `getAllStudents` — fetch all documents, return 200
    - Implement `updateStudent` — find by id, update with `{ new: true }`, return 200 or 404
    - Implement `deleteStudent` — find by id, delete, return 200 or 404
    - _Requirements: 3.1, 3.2, 4.1, 5.1, 5.2, 6.1, 6.2_

  - [x] 2.3 Create the Express router
    - Create `server/routes/studentRoutes.js`
    - Wire routes: `POST /add`, `GET /all`, `PUT /update/:id`, `DELETE /delete/:id` to the controller functions
    - _Requirements: 3.1, 4.1, 5.1, 6.1_

  - [x] 2.4 Create the Express entry point
    - Create `server/server.js`
    - Enable CORS and `express.json()` middleware
    - Connect to MongoDB at `mongodb://localhost:27017/studentsDB`, log success or log error and exit on failure
    - Mount the student router at `/students`
    - Listen on port 5000
    - _Requirements: 1.1, 1.2, 1.3, 7.1, 7.2_

  - [ ]* 2.5 Write unit tests for the student controller
    - Use Jest + `mongodb-memory-server` to test each controller function in isolation
    - Test 201/400 for create, 200 for getAll, 200/404 for update, 200/404 for delete
    - _Requirements: 3.1, 3.2, 5.1, 5.2, 6.1, 6.2_

- [ ] 3. Checkpoint — backend
  - Start the server (`node server/server.js`) and verify all four routes respond correctly via a REST client (e.g., Postman or curl). Ensure all tests pass if written. Ask the user if any questions arise.

- [x] 4. Implement the frontend API layer
  - Create `client/src/api/studentApi.js`
  - Export `addStudent`, `getStudents`, `updateStudent`, `deleteStudent` as thin Axios wrappers pointing to `http://localhost:5000/students`
  - _Requirements: 3.1, 4.1, 5.1, 6.1_

- [x] 5. Implement React components
  - [x] 5.1 Implement `StudentForm` component
    - Create `client/src/components/StudentForm.jsx`
    - Controlled inputs for `name`, `email`, `callNumber`
    - Accept `onSubmit`, `editingStudent`, and `onCancelEdit` props
    - Toggle submit button label between "Add Student" and "Update Student" based on `editingStudent`
    - Clear all fields after successful submission
    - Show a Cancel button when in edit mode
    - _Requirements: 8.1, 8.2, 8.3, 8.4_

  - [x] 5.2 Implement `StudentList` component
    - Create `client/src/components/StudentList.jsx`
    - Accept `students`, `onEdit`, and `onDelete` props
    - Render a card per student showing `name`, `email`, `callNumber`
    - Each card has a blue Edit button and a red Delete button
    - Display an empty-state message when the array is empty
    - _Requirements: 4.3, 9.1, 9.2, 9.3, 9.4_

  - [x] 5.3 Implement `App.jsx` with state and callbacks
    - Hold `students` array state and `editingStudent` state (null or student object)
    - Implement `fetchStudents` (calls `getStudents`, sets state)
    - Implement `handleAdd` (calls `addStudent`, refreshes list)
    - Implement `handleUpdate` (calls `updateStudent`, refreshes list, clears edit state)
    - Implement `handleDelete` (calls `deleteStudent`, refreshes list)
    - Implement `handleEdit` (sets `editingStudent`)
    - Call `fetchStudents` on mount
    - Render `<StudentForm>` and `<StudentList>` with appropriate props
    - _Requirements: 3.3, 4.2, 5.3, 5.4, 6.3_

  - [ ]* 5.4 Write unit tests for React components
    - Use Vitest + React Testing Library
    - Test `StudentForm`: renders correct button label in add/edit mode, clears fields on submit
    - Test `StudentList`: renders student cards, shows empty state, calls `onEdit`/`onDelete` on button click
    - _Requirements: 8.1, 8.2, 8.3, 8.4, 9.1, 9.2, 9.3_

- [x] 6. Apply styling
  - Add CSS (or inline styles / CSS modules) to `StudentForm` and `StudentList` implementing the card-based layout with blue, green, orange, and red color scheme for action buttons
  - _Requirements: 9.4_

- [ ] 7. Final checkpoint — full integration
  - Run both server and client concurrently and verify the complete CRUD flow end-to-end through the browser UI. Ensure all automated tests pass. Ask the user if any questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for a faster MVP
- Each task references specific requirements for traceability
- The server must be running before the client can make API calls
- No property-based tests are included as the design contains no Correctness Properties section
