const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// Student Register
const registerStudent = async (req, res) => {

    const { name, email, password, department, cgpa, skills } = req.body;

    try {

        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO students
            (name, email, password, department, cgpa, skills)
            VALUES (?, ?, ?, ?, ?, ?)
        `;

        db.query(
            sql,
            [name, email, hashedPassword, department, cgpa, skills],
            (err, result) => {

                if (err) {
                    return res.status(500).json({
                        message: "Student registration failed",
                        error: err
                    });
                }

                res.json({
                    message: "Student registered successfully",
                    studentId: result.insertId
                });

            }
        );

    } catch (error) {

        res.status(500).json({
            message: "Server Error"
        });

    }

};


// Student Login
const loginStudent = (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM students WHERE email = ?";

    db.query(sql, [email], async (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Login error"
            });
        }

        if (result.length === 0) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const student = result[0];

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            {
                student_id: student.student_id,
                email: student.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );

        res.json({
            message: "Login successful",
            token: token,
            student: {
                student_id: student.student_id,
                name: student.name,
                email: student.email,
                department: student.department,
                cgpa: student.cgpa,
                skills: student.skills
            }
        });

    });

};

module.exports = {
    registerStudent,
    loginStudent
};