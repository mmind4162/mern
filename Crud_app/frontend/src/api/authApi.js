// authApi.js - Auth API Calls
// Axios wrappers for login and signup requests to the backend.

import axios from "axios";

const BASE_URL = "http://localhost:5000/auth";

// Send signup data → returns { token }
export const registerUser = (username, email, password) =>
  axios.post(`${BASE_URL}/register`, { username, email, password });

// Send login data → returns { token }
export const loginUser = (email, password) =>
  axios.post(`${BASE_URL}/login`, { email, password });
