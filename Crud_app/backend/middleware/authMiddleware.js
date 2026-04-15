// authMiddleware.js - JWT Protection Middleware
// This function runs BEFORE any protected route handler.
// It checks that the request carries a valid JWT in the Authorization header.
// If valid → request continues. If not → 401 error is returned.

const jwt = require("jsonwebtoken");

const protect = (req, res, next) => {
  // The Authorization header should look like: "Bearer <token>"
  const authHeader = req.headers.authorization;

  // 1. Check if the header exists and starts with "Bearer"
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  // 2. Extract the token part (everything after "Bearer ")
  const token = authHeader.split(" ")[1];

  try {
    // 3. Verify the token using our secret key
    // If the token is expired or tampered with, jwt.verify() will throw an error
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. Attach the decoded user info to the request object
    // Now any route handler can access req.user.id
    req.user = decoded;

    // 5. Move on to the actual route handler
    next();

  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};

module.exports = { protect };
