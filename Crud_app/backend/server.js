// server.js - Express App Entry Point
// This is the main file that starts the backend server.
// It sets up middleware, connects to MongoDB, and registers routes.

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

const app = express();

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
// cors()         → allows the React frontend (port 3000) to call this API (port 5000)
// express.json() → parses incoming JSON request bodies so we can read req.body
app.use(cors());
app.use(express.json());

// ─── DATABASE ─────────────────────────────────────────────────────────────────
connectDB(); // connect to MongoDB before handling any requests

// ─── ROUTES ───────────────────────────────────────────────────────────────────
// All student-related routes are prefixed with /students
// e.g. POST /students/add, GET /students/all, etc.
app.use("/students", studentRoutes);

// ─── START SERVER ─────────────────────────────────────────────────────────────
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
