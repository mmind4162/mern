// App.jsx - Root Component with Routing
// Sets up React Router routes:
//   /         → Dashboard (protected — requires login)
//   /login    → Login page
//   /signup   → Signup page

import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import PrivateRoute from "./components/PrivateRoute";
import StudentForm from "./components/StudentForm";
import StudentList from "./components/StudentList";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import {
  addStudent,
  getStudents,
  updateStudent,
  deleteStudent,
} from "./api/studentApi";
import "./App.css";

// ─── DASHBOARD ────────────────────────────────────────────────────────────────
// The main student management page — only visible when logged in.
function Dashboard() {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [editingStudent, setEditingStudent] = useState(null);

  const fetchStudents = async () => {
    const res = await getStudents();
    setStudents(res.data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleAdd = async (formData) => {
    await addStudent(formData);
    fetchStudents();
  };

  const handleUpdate = async (formData) => {
    await updateStudent(editingStudent._id, formData);
    setEditingStudent(null);
    fetchStudents();
  };

  const handleDelete = async (id) => {
    await deleteStudent(id);
    fetchStudents();
  };

  const handleEdit = (student) => setEditingStudent(student);

  const handleCancelEdit = () => setEditingStudent(null);

  // Logout: clears token and redirects to login page
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="container">
      {/* Header with title and logout button */}
      <div className="dashboard-header">
        <h1 className="title">🎓 Student Management System</h1>
        <button className="btn delete logout-btn" onClick={handleLogout}>
          Logout
        </button>
      </div>

      <StudentForm
        onSubmit={editingStudent ? handleUpdate : handleAdd}
        editingStudent={editingStudent}
        onCancelEdit={handleCancelEdit}
      />

      <h2 className="subtitle" style={{ marginTop: "30px" }}>
        All Students ({students.length})
      </h2>

      <StudentList
        students={students}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

// ─── APP WITH ROUTING ─────────────────────────────────────────────────────────
function App() {
  return (
    // AuthProvider makes token/login/logout available to all components
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Protected route — redirects to /login if not authenticated */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
