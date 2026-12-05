const db = require("../config/db");

// Get all students and search students
exports.getStudents = (req, res) => {
    const search = req.query.search || "";

    const sql = `
        SELECT * FROM students
        WHERE name LIKE ? OR email LIKE ? OR course LIKE ?
        ORDER BY id DESC
    `;

    const value = `%${search}%`;

    db.query(sql, [value, value, value], (err, result) => {
        if (err) {
            return res.status(500).json({ message: err.message });
        }

        res.json(result);
    });
};

// Get student by ID
exports.getStudentById = (req, res) => {
    db.query(
        "SELECT * FROM students WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.length === 0) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.json(result[0]);
        }
    );
};

// Add student
exports.addStudent = (req, res) => {
    const { name, email, course } = req.body;

    if (!name || !email || !course) {
        return res.status(400).json({
            message: "Name, email and course are required"
        });
    }

    db.query(
        "INSERT INTO students (name, email, course) VALUES (?, ?, ?)",
        [name, email, course],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            res.status(201).json({
                message: "Student added successfully",
                id: result.insertId
            });
        }
    );
};

// Update student
exports.updateStudent = (req, res) => {
    const { name, email, course } = req.body;

    db.query(
        "UPDATE students SET name = ?, email = ?, course = ? WHERE id = ?",
        [name, email, course, req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.json({ message: "Student updated successfully" });
        }
    );
};

// Delete student
exports.deleteStudent = (req, res) => {
    db.query(
        "DELETE FROM students WHERE id = ?",
        [req.params.id],
        (err, result) => {
            if (err) {
                return res.status(500).json({ message: err.message });
            }

            if (result.affectedRows === 0) {
                return res.status(404).json({ message: "Student not found" });
            }

            res.json({ message: "Student deleted successfully" });
        }
    );
};