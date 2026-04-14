// StudentList.jsx - Display All Students
// Renders a card for each student with Edit and Delete buttons.
// If there are no students, shows an empty state message.

function StudentList({ students, onEdit, onDelete }) {
  // Empty state — shown when no students exist in the database
  if (students.length === 0) {
    return (
      <div className="empty-state">
        <p>No students found. Add one above! 🎓</p>
      </div>
    );
  }

  return (
    <div className="list">
      {students.map((student) => (
        // Each student gets a unique key using their MongoDB _id
        <div className="item" key={student._id}>
          {/* Student info */}
          <div className="student-info">
            <p>
              <strong>Name:</strong> {student.name}
            </p>
            <p>
              <strong>Email:</strong> {student.email}
            </p>
            <p>
              <strong>Call:</strong> {student.callNumber}
            </p>
          </div>

          {/* Action buttons */}
          <div className="actions">
            {/* Edit button → passes this student to App.jsx to fill the form */}
            <button className="btn edit" onClick={() => onEdit(student)}>
              Edit
            </button>
            {/* Delete button → passes the student's _id to App.jsx to remove it */}
            <button className="btn delete" onClick={() => onDelete(student._id)}>
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StudentList;
