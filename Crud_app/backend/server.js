// server.js - Express App Entry Point
// Starts the backend server, connects to MongoDB, and registers all routes.

require("dotenv").config(); // load .env variables (JWT_SECRET, etc.)

const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");
const authRoutes = require("./routes/authRoutes");

const app = express();

// ─── MIDDLEWARE ───────────────────────────────────────────────────────────────
app.use(cors());           // allow requests from React frontend (port 3000)
app.use(express.json());   // parse JSON request bodies

// ─── DATABASE ─────────────────────────────────────────────────────────────────
connectDB();

// ─── ROUTES ───────────────────────────────────────────────────────────────────
app.use("/auth", authRoutes);         // POST /auth/register, POST /auth/login
app.use("/students", studentRoutes);  // protected CRUD routes

// ─── START SERVER ─────────────────────────────────────────────────────────────
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
