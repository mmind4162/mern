// studentController.js - Business Logic
// Each function here handles one API operation (Create, Read, Update, Delete).
// Controllers keep the route file clean by separating logic from routing.

const Student = require("../models/Student");

// ─── CREATE ──────────────────────────────────────────────────────────────────
// POST /students/add
// Receives { name, email, callNumber } from the request body and saves to DB.
const createStudent = async (req, res) => {
  try {
    const { name, email, callNumber } = req.body;

    // Basic validation — all three fields are required
    if (!name || !email || !callNumber) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const student = new Student({ name, email, callNumber });
    const saved = await student.save(); // save to MongoDB
    res.status(201).json(saved);        // 201 = Created
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ─── READ ALL ─────────────────────────────────────────────────────────────────
// GET /students/all
// Returns every student document from the database as a JSON array.
const getAllStudents = async (req, res) => {
  try {
    const students = await Student.find(); // fetch all documents
    res.status(200).json(students);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── UPDATE ───────────────────────────────────────────────────────────────────
// PUT /students/update/:id
// Finds a student by MongoDB _id and replaces its fields with the new values.
const updateStudent = async (req, res) => {
  try {
    const updated = await Student.findByIdAndUpdate(
      req.params.id,   // the :id from the URL
      req.body,        // new field values from the request body
      { new: true, runValidators: true } // return updated doc + run schema validation
    );

    if (!updated) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(updated);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// ─── DELETE ───────────────────────────────────────────────────────────────────
// DELETE /students/delete/:id
// Removes a student document from the database by its _id.
const deleteStudent = async (req, res) => {
  try {
    const deleted = await Student.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Student deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createStudent, getAllStudents, updateStudent, deleteStudent };
