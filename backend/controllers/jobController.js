const db = require("../config/db");


// Create Job

const createJob = (req, res) => {

    const {
        company_id,
        title,
        salary,
        location,
        description
    } = req.body;


    const sql = `
        INSERT INTO jobs
        (company_id, title, salary, location, description)
        VALUES (?, ?, ?, ?, ?)
    `;


    db.query(
        sql,
        [
            company_id,
            title,
            salary,
            location,
            description
        ],
        (err, result) => {


            if (err) {
                return res.status(500).json({
                    message: "Job creation failed",
                    error: err
                });
            }


            res.json({
                message: "Job posted successfully",
                jobId: result.insertId
            });

        }
    );

};
// Get All Jobs

const getJobs = (req, res) => {

    const sql = `
        SELECT 
        jobs.job_id,
        companies.company_name,
        jobs.title,
        jobs.salary,
        jobs.location,
        jobs.description
        FROM jobs
        JOIN companies
        ON jobs.company_id = companies.company_id
    `;


    db.query(sql, (err, result) => {

        if (err) {
            return res.status(500).json({
                message: "Failed to fetch jobs"
            });
        }


        res.json(result);

    });

};

// Update Job

const updateJob = (req, res) => {

    const jobId = req.params.id;

    const {
        title,
        salary,
        location,
        description
    } = req.body;

    const sql = `
        UPDATE jobs
        SET
        title = ?,
        salary = ?,
        location = ?,
        description = ?
        WHERE job_id = ?
    `;

    db.query(
        sql,
        [
            title,
            salary,
            location,
            description,
            jobId
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Job update failed",
                    error: err
                });
            }

            res.json({
                message: "Job updated successfully"
            });

        }
    );

};
// Delete Job

const deleteJob = (req, res) => {

    const jobId = req.params.id;

    const sql = `
        DELETE FROM jobs
        WHERE job_id = ?
    `;

    db.query(
        sql,
        [jobId],
        (err, result) => {

            if (err) {

                return res.status(500).json({
                    message: "Job delete failed",
                    error: err
                });

            }


            res.json({
                message: "Job deleted successfully"
            });

        }
    );

};
module.exports = {
    createJob,
    getJobs,
    updateJob,
    deleteJob
};