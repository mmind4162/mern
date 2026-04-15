// Login.jsx - Login Page
// Renders a form for email + password.
// On success: saves JWT and redirects to the dashboard.
// On error: shows the error message from the backend.

import { useState } from "react";
import { useNavigate, Link, Navigate } from "react-router-dom";
import { loginUser } from "../api/authApi";
import { useAuth } from "../context/AuthContext";

function Login() {
  const { token, login } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState(""); // stores error message to show user

  // If already logged in, skip the login page and go straight to dashboard
  if (token) return <Navigate to="/" replace />;

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(""); // clear previous errors

    try {
      const res = await loginUser(form.email, form.password);
      login(res.data.token);  // save token to context + localStorage
      navigate("/");          // redirect to dashboard
    } catch (err) {
      // Show the error message returned by the backend
      setError(err.response?.data?.message || "Login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1 className="auth-title">🔐 Login</h1>
        <p className="auth-subtitle">Welcome back! Please sign in.</p>

        <form onSubmit={handleSubmit}>
          <input
            className="input"
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
            required
          />
          <input
            className="input"
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
            required
          />

          {/* Show error message if login fails */}
          {error && <p className="auth-error">{error}</p>}

          <button type="submit" className="btn add">
            Login
          </button>
        </form>

        <p className="auth-link">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
