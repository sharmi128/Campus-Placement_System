const db = require("../config/db");

// Apply Job
const applyJob = (req, res) => {

    const { student_id, job_id } = req.body;

    const sql = `
        INSERT INTO applications (student_id, job_id, status)
        VALUES (?, ?, ?)
    `;

    db.query(
        sql,
        [student_id, job_id, "Applied"],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Application failed",
                    error: err
                });
            }

            res.json({
                message: "Job applied successfully",
                application_id: result.insertId
            });

        }
    );

};

// View Applications
const getApplications = (req, res) => {

    const sql = `
        SELECT
        applications.application_id,
        students.name,
        jobs.title,
        applications.status
        FROM applications
        JOIN students
        ON applications.student_id = students.student_id
        JOIN jobs
        ON applications.job_id = jobs.job_id
    `;

    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch applications"
            });
        }

        res.json(result);

    });

};

// Update Status
const updateStatus = (req, res) => {

    const { id } = req.params;
    const { status } = req.body;

    const sql = "UPDATE applications SET status=? WHERE application_id=?";

    db.query(sql, [status, id], (err) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to update status"
            });
        }

        res.json({
            message: "Application status updated"
        });

    });

};

module.exports = {
    applyJob,
    getApplications,
    updateStatus
};