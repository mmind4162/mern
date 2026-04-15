// PrivateRoute.jsx - Protected Route Guard
// Wraps any page that requires login.
// If the user has a token → show the page.
// If no token → redirect to /login automatically.

import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function PrivateRoute({ children }) {
  const { token } = useAuth(); // get token from global auth context

  // If logged in, render the protected page (children)
  // If not logged in, redirect to the login page
  return token ? children : <Navigate to="/login" replace />;
}

export default PrivateRoute;
