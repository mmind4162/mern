// studentApi.js - API Helper Functions
// These are thin wrappers around Axios.
// Instead of writing axios.get(...) everywhere in components,
// we call these named functions — cleaner and easier to maintain.

import axios from "axios";

// Base URL of our Express backend
const BASE_URL = "http://localhost:5000/students";

// Add a new student
export const addStudent = (data) => axios.post(`${BASE_URL}/add`, data);

// Get all students
export const getStudents = () => axios.get(`${BASE_URL}/all`);

// Update a student by id
export const updateStudent = (id, data) => axios.put(`${BASE_URL}/update/${id}`, data);

// Delete a student by id
export const deleteStudent = (id) => axios.delete(`${BASE_URL}/delete/${id}`);
