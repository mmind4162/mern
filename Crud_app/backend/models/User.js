// User.js - User Model
// Defines the shape of a user document in MongoDB.
// Passwords are NEVER stored as plain text — only bcrypt hashes.

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: {
    type: String,
    required: [true, "Username is required"],
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true, // no two users can have the same email
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    // stored as a bcrypt hash, never as plain text
  },
});

module.exports = mongoose.model("User", userSchema);
