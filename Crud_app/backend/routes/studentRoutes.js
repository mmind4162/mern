// studentRoutes.js - Protected Student API Routes
// All routes here require a valid JWT (via the protect middleware).
// If no token or invalid token → 401 is returned before reaching the controller.

const express = require("express");
const router = express.Router();
const { protect } = require("../middleware/authMiddleware");
const {
  createStudent,
  getAllStudents,
  updateStudent,
  deleteStudent,
} = require("../controllers/studentController");

// protect runs first on every route — it checks the JWT
router.post("/add",         protect, createStudent);
router.get("/all",          protect, getAllStudents);
router.put("/update/:id",   protect, updateStudent);
router.delete("/delete/:id",protect, deleteStudent);

module.exports = router;
