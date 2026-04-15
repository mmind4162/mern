// studentApi.js - Student API Calls
// All requests now include the JWT token in the Authorization header.
// The backend's protect middleware checks this token on every request.

import axios from "axios";

const BASE_URL = "http://localhost:5000/students";

// Helper: reads the token from localStorage and returns it as an Axios config object
// This is attached to every request so the backend knows who is making the call
const authHeader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// Add a new student (protected)
export const addStudent = (data) =>
  axios.post(`${BASE_URL}/add`, data, authHeader());

// Get all students (protected)
export const getStudents = () =>
  axios.get(`${BASE_URL}/all`, authHeader());

// Update a student by id (protected)
export const updateStudent = (id, data) =>
  axios.put(`${BASE_URL}/update/${id}`, data, authHeader());

// Delete a student by id (protected)
export const deleteStudent = (id) =>
  axios.delete(`${BASE_URL}/delete/${id}`, authHeader());
