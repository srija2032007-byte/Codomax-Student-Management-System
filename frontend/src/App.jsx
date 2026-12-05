import { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("codomax_students");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  const [search, setSearch] = useState("");
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });
  const [editId, setEditId] = useState(null);
  const [message, setMessage] = useState("");

  const saveStudents = (updatedStudents) => {
    setStudents(updatedStudents);
    localStorage.setItem(
      "codomax_students",
      JSON.stringify(updatedStudents)
    );
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailExists = students.some(
      (student) =>
        student.email.toLowerCase() === form.email.toLowerCase() &&
        student.id !== editId
    );

    if (emailExists) {
      setMessage("This email is already registered.");
      return;
    }

    if (editId) {
      const updatedStudents = students.map((student) =>
        student.id === editId
          ? { ...student, ...form }
          : student
      );

      saveStudents(updatedStudents);
      setMessage("Student updated successfully!");
    } else {
      const newStudent = {
        id: Date.now(),
        ...form
      };

      saveStudents([...students, newStudent]);
      setMessage("Student added successfully!");
    }

    setForm({ name: "", email: "", course: "" });
    setEditId(null);
  };

  const handleEdit = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course
    });

    setEditId(student.id);
    setMessage("");
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this student?")) {
      return;
    }

    const updatedStudents = students.filter(
      (student) => student.id !== id
    );

    saveStudents(updatedStudents);
    setMessage("Student deleted successfully!");
  };

  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.email} ${student.course}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>CODOMAX</h1>
          <p>Student Management System</p>
        </div>
        <span className="badge">FULL STACK PROJECT</span>
      </header>

      <main className="container">
        <section className="welcome">
          <h2>Student Dashboard</h2>
          <p>Manage student records in one place.</p>
        </section>

        <section className="stats">
          <div className="stat-card">
            <h3>{filteredStudents.length}</h3>
            <p>Students Found</p>
          </div>
        </section>

        <section className="form-section">
          <h2>{editId ? "Update Student" : "Add New Student"}</h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Student Name"
              value={form.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="text"
              name="course"
              placeholder="Course"
              value={form.course}
              onChange={handleChange}
              required
            />

            <button type="submit">
              {editId ? "Update Student" : "Add Student"}
            </button>

            {editId && (
              <button
                type="button"
                className="cancel-btn"
                onClick={() => {
                  setEditId(null);
                  setForm({ name: "", email: "", course: "" });
                  setMessage("");
                }}
              >
                Cancel
              </button>
            )}
          </form>

          {message && <p className="message">{message}</p>}
        </section>

        <section className="table-section">
          <div className="table-heading">
            <h2>Student Records</h2>

            <input
              type="search"
              placeholder="Search students..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Course</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>
                {filteredStudents.length > 0 ? (
                  filteredStudents.map((student) => (
                    <tr key={student.id}>
                      <td>{student.id}</td>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>{student.course}</td>
                      <td>
                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5">No students found.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>
      </main>

      <footer>
        <p>© 2026 CODOMAX | Student Management System</p>
      </footer>
    </div>
  );
}

export default App;