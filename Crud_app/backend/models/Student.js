// Student.js - Mongoose Model
// This defines the shape of a "student" document stored in MongoDB.
// Mongoose uses this schema to validate data before saving.

const mongoose = require("mongoose");

// Define the schema (structure) for a student record
const studentSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"], // validation: field must exist
  },
  email: {
    type: String,
    required: [true, "Email is required"],
  },
  callNumber: {
    type: String,
    required: [true, "Call number is required"],
  },
});

// Create and export the model
// "Student" becomes the collection name "students" in MongoDB automatically
module.exports = mongoose.model("Student", studentSchema);
