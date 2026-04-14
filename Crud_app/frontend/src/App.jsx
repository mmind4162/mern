// App.jsx - Root Component
// This is the brain of the frontend.
// It holds all state and passes data + callbacks down to child components.

import { useEffect, useState } from "react";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} from "./api/studentApi";
import "./App.css";

function App() {
  // students → array of all student records fetched from the backend
  const [students, setStudents] = useState([]);

  // editingStudent → the student object currently being edited (null = add mode)
  const [editingStudent, setEditingStudent] = useState(null);

  // ─── FETCH ALL STUDENTS ────────────────────────────────────────────────────
  // Called on page load and after every add/update/delete to keep the list fresh
  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  // Run fetchStudents once when the component first mounts (page load)
  useEffect(() => {
    fetchStudents();
  }, []);

  // ─── ADD STUDENT ──────────────────────────────────────────────────────────
  const handleAdd = async (formData) => {
    await addStudent(formData); // send POST request to backend
    fetchStudents();            // refresh the list
  };

  // ─── UPDATE STUDENT ───────────────────────────────────────────────────────
  const handleUpdate = async (formData) => {
    await updateStudent(editingStudent._id, formData); // send PUT request
    setEditingStudent(null); // exit edit mode
    fetchStudents();         // refresh the list
  };

  // ─── DELETE STUDENT ───────────────────────────────────────────────────────
  const handleDelete = async (id) => {
    await deleteStudent(id); // send DELETE request
    fetchStudents();         // refresh the list
  };

  // ─── EDIT STUDENT (set edit mode) ─────────────────────────────────────────
  // When user clicks Edit, we store that student in state.
  // StudentForm watches editingStudent and fills its inputs automatically.
  const handleEdit = (student) => {
    setEditingStudent(student);
  };

  // ─── CANCEL EDIT ──────────────────────────────────────────────────────────
  const handleCancelEdit = () => {
    setEditingStudent(null); // go back to add mode
  };

  return (
    <div className="container">
      <h1 className="title">🎓 Student Management System</h1>

      {/* Form — handles both Add and Update depending on editingStudent */}
      <StudentForm
        onSubmit={editingStudent ? handleUpdate : handleAdd}
        editingStudent={editingStudent}
        onCancelEdit={handleCancelEdit}
      />

      {/* Section heading */}
      <h2 className="subtitle" style={{ marginTop: "30px" }}>
        All Students ({students.length})
      </h2>

      {/* List of all students */}
      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
