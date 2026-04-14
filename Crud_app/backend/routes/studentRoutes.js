// studentRoutes.js - API Routes
// This file maps HTTP methods + URL paths to controller functions.
// All routes here are prefixed with /students (set in server.js).

const express = require("express");
const router = express.Router();
const {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// POST   /students/add          → create a new student
router.post("/add", createStudent);

// GET    /students/all          → get all students
router.get("/all", getAllStudents);

// PUT    /students/update/:id   → update student by id
router.put("/update/:id", updateStudent);

// DELETE /students/delete/:id   → delete student by id
router.delete("/delete/:id", deleteStudent);

module.exports = router;
