# Requirements Document

## Introduction

A full-stack Student Management System built with the MERN stack (MongoDB, Express, React, Node.js). The system allows users to create, read, update, and delete student records through a modern web interface. The backend exposes a REST API served by Express on Node.js, persisting data in a local MongoDB database. The frontend is a React single-page application that communicates with the backend via Axios HTTP calls.

## Glossary

- **System**: The complete Student Management System (frontend + backend combined)
- **API**: The Express REST API running on port 5000
- **Database**: The MongoDB instance at mongodb://localhost:27017/studentsDB
- **Student**: A record containing a name, email address, and call number
- **Student_Model**: The Mongoose schema/model representing a Student document in MongoDB
- **Student_Form**: The React form component used to create or update a Student record
- **Student_List**: The React component that displays all Student records
- **Client**: The React frontend application running in the browser
- **Server**: The Node.js + Express backend application

---

## Requirements

### Requirement 1: Database Connection

**User Story:** As a developer, I want the Server to connect to MongoDB on startup, so that student data can be persisted reliably.

#### Acceptance Criteria

1. WHEN the Server starts, THE Server SHALL attempt to connect to MongoDB at `mongodb://localhost:27017/studentsDB`.
2. WHEN the MongoDB connection is established successfully, THE Server SHALL log a confirmation message to the console.
3. IF the MongoDB connection fails, THEN THE Server SHALL log a descriptive error message to the console and terminate the process.

---

### Requirement 2: Student Data Model

**User Story:** As a developer, I want a well-defined Student schema, so that all student records stored in the Database have a consistent structure.

#### Acceptance Criteria

1. THE Student_Model SHALL define a `name` field of type String that is required.
2. THE Student_Model SHALL define an `email` field of type String that is required.
3. THE Student_Model SHALL define a `callNumber` field of type String that is required.
4. WHEN a Student document is saved without a required field, THE Database SHALL reject the operation and return a validation error.

---

### Requirement 3: Create Student

**User Story:** As a user, I want to add a new student record, so that I can track students in the system.

#### Acceptance Criteria

1. WHEN the Client sends a POST request to `/students/add` with a valid `name`, `email`, and `callNumber`, THE API SHALL save the new Student to the Database and return the saved Student object with HTTP status 201.
2. IF the Client sends a POST request to `/students/add` with one or more missing required fields, THEN THE API SHALL return a descriptive error message with HTTP status 400.
3. WHEN a new Student is successfully created, THE Student_List SHALL display the new Student without requiring a full page reload.

---

### Requirement 4: Read All Students

**User Story:** As a user, I want to view all student records, so that I can see who is currently in the system.

#### Acceptance Criteria

1. WHEN the Client sends a GET request to `/students/all`, THE API SHALL return an array of all Student documents from the Database with HTTP status 200.
2. WHEN the Client application loads, THE Client SHALL fetch and display all existing Student records from the API.
3. WHILE the Database contains no Student records, THE Student_List SHALL display an empty state to the user.

---

### Requirement 5: Update Student

**User Story:** As a user, I want to edit an existing student record, so that I can correct or update student information.

#### Acceptance Criteria

1. WHEN the Client sends a PUT request to `/students/update/:id` with a valid student `id` and updated fields, THE API SHALL update the matching Student document in the Database and return the updated Student object with HTTP status 200.
2. IF the Client sends a PUT request to `/students/update/:id` with an `id` that does not exist in the Database, THEN THE API SHALL return a descriptive error message with HTTP status 404.
3. WHEN the user clicks the Edit button on a Student record, THE Student_Form SHALL populate with that Student's existing `name`, `email`, and `callNumber` values.
4. WHEN an update is submitted successfully, THE Student_Form SHALL reset to its empty Add state and THE Student_List SHALL reflect the updated values.

---

### Requirement 6: Delete Student

**User Story:** As a user, I want to remove a student record, so that I can keep the system free of outdated entries.

#### Acceptance Criteria

1. WHEN the Client sends a DELETE request to `/students/delete/:id` with a valid student `id`, THE API SHALL remove the matching Student document from the Database and return a success message with HTTP status 200.
2. IF the Client sends a DELETE request to `/students/delete/:id` with an `id` that does not exist in the Database, THEN THE API SHALL return a descriptive error message with HTTP status 404.
3. WHEN a Student is successfully deleted, THE Student_List SHALL remove that Student's entry without requiring a full page reload.

---

### Requirement 7: CORS and API Accessibility

**User Story:** As a developer, I want the API to accept requests from the React frontend, so that the Client and Server can communicate without browser security errors.

#### Acceptance Criteria

1. THE Server SHALL enable CORS for all routes so that the Client running on a different port can make HTTP requests to the API.
2. THE Server SHALL parse incoming JSON request bodies so that the API can read data sent by the Client.

---

### Requirement 8: Student Form UI

**User Story:** As a user, I want a clear form to enter student details, so that I can add or update records easily.

#### Acceptance Criteria

1. THE Student_Form SHALL contain input fields for `name`, `email`, and `callNumber`.
2. WHILE no edit is in progress, THE Student_Form SHALL display an "Add Student" submit button.
3. WHILE an edit is in progress, THE Student_Form SHALL display an "Update Student" submit button.
4. WHEN a form submission completes successfully, THE Student_Form SHALL clear all input fields.

---

### Requirement 9: Student List UI

**User Story:** As a user, I want to see all students in a readable list, so that I can manage records at a glance.

#### Acceptance Criteria

1. THE Student_List SHALL display each Student's `name`, `email`, and `callNumber`.
2. THE Student_List SHALL provide an Edit button for each Student record that triggers the update flow.
3. THE Student_List SHALL provide a Delete button for each Student record that triggers the delete flow.
4. THE System SHALL apply a modern card-based visual style using a blue, green, orange, and red color scheme to distinguish UI actions.
