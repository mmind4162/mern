// StudentForm.jsx - Add / Update Form
// This component renders the input form.
// It works in two modes:
//   - Add mode:    shows "Add Student" button (when no student is being edited)
//   - Edit mode:   shows "Update Student" + "Cancel" buttons (when editing)

import { useState, useEffect } from "react";

function StudentForm({ onSubmit, editingStudent, onCancelEdit }) {
  // form state holds the three input values
  const [form, setForm] = useState({ name: "", email: "", callNumber: "" });

  // When editingStudent changes (user clicked Edit), fill the form with that student's data
  useEffect(() => {
    if (editingStudent) {
      setForm({
        name: editingStudent.name,
        email: editingStudent.email,
        callNumber: editingStudent.callNumber,
      });
    } else {
      // No student being edited → clear the form
      setForm({ name: "", email: "", callNumber: "" });
    }
  }, [editingStudent]);

  // Update a single field in the form state when user types
  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // Called when the form is submitted
  const handleSubmit = async (e) => {
    e.preventDefault(); // prevent page reload
    await onSubmit(form); // pass form data up to App.jsx
    setForm({ name: "", email: "", callNumber: "" }); // clear form after submit
  };

  return (
    <div className="card">
      <h2 className="subtitle">
        {editingStudent ? "✏️ Update Student" : "➕ Add Student"}
      </h2>

      <form onSubmit={handleSubmit}>
        <input
          className="input"
          placeholder="Enter Name"
          name="name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          placeholder="Enter Email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          className="input"
          placeholder="Enter Call Number"
          name="callNumber"
          value={form.callNumber}
          onChange={handleChange}
          required
        />

        {/* Toggle button label based on mode */}
        {editingStudent ? (
          <>
            <button type="submit" className="btn update">
              Update Student
            </button>
            {/* Cancel button clears edit mode without saving */}
            <button
              type="button"
              className="btn cancel"
              onClick={onCancelEdit}
            >
              Cancel
            </button>
          </>
        ) : (
          <button type="submit" className="btn add">
            Add Student
          </button>
        )}
      </form>
    </div>
  );
}

export default StudentForm;
