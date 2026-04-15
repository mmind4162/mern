// authRoutes.js - Authentication Routes
// Maps POST /auth/register and POST /auth/login to controller functions.

const express = require("express");
const router = express.Router();
const { register, login } = require("../controllers/authController");

// POST /auth/register → create a new user account
router.post("/register", register);

// POST /auth/login → log in with email + password
router.post("/login", login);

module.exports = router;
