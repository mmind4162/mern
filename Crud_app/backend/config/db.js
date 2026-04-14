// db.js - MongoDB Connection
// This function connects our app to the local MongoDB database.
// We call it once when the server starts.

const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/studentsDB");
    console.log("✅ MongoDB Connected");
  } catch (error) {
    console.error("❌ MongoDB connection failed:", error.message);
    process.exit(1); // stop the server if DB connection fails
  }
};

module.exports = connectDB;
