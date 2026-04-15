// authController.js - Authentication Logic
// Handles user registration and login.
// Uses bcryptjs to hash passwords and jsonwebtoken to create JWTs.

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const User = require("../models/User");

// Helper: create a signed JWT for a user
// The token contains the user's _id and expires in 7 days
const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET,
    { expiresIn: "7d" }
  );
};

// ─── REGISTER ─────────────────────────────────────────────────────────────────
// POST /auth/register
// Creates a new user account with a hashed password and returns a JWT.
const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 1. Validate — all fields must be present
    if (!username || !email || !password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 2. Check if email is already registered
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: "Email already in use" });
    }

    // 3. Hash the password (saltRounds = 10 is a good default)
    const hashedPassword = await bcrypt.hash(password, 10);

    // 4. Save the new user to MongoDB
    const user = new User({ username, email, password: hashedPassword });
    await user.save();

    // 5. Return a JWT so the user is immediately logged in after signup
    const token = generateToken(user._id);
    res.status(201).json({ token });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ─── LOGIN ────────────────────────────────────────────────────────────────────
// POST /auth/login
// Verifies email + password and returns a JWT on success.
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // 1. Validate — both fields must be present
    if (!email || !password) {
      return res.status(400).json({ message: "Email and password are required" });
    }

    // 2. Find the user by email
    const user = await User.findOne({ email });
    if (!user) {
      // Use a generic message to avoid revealing which emails are registered
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 3. Compare the submitted password with the stored hash
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // 4. Return a JWT
    const token = generateToken(user._id);
    res.status(200).json({ token });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { register, login };
