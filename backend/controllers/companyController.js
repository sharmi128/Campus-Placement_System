const db = require("../config/db");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");


// Company Register
const registerCompany = async (req, res) => {

    const { company_name, email, password, location } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const sql = `
        INSERT INTO companies
        (company_name, email, password, location)
        VALUES (?, ?, ?, ?)
    `;


    db.query(
        sql,
        [company_name, email, hashedPassword, location],
        (err, result) => {

            if (err) {
                return res.status(500).json({
                    message: "Company registration failed",
                    error: err
                });
            }


            res.json({
                message: "Company registered successfully",
                companyId: result.insertId
            });

        }
    );

};

const loginCompany = (req, res) => {

    const { email, password } = req.body;


    const sql = "SELECT * FROM companies WHERE email = ?";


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


        const company = result[0];


        const isMatch = await bcrypt.compare(
            password,
            company.password
        );


        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }


        const token = jwt.sign(
            {
                company_id: company.company_id,
                email: company.email
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "1h"
            }
        );


        res.json({
            message: "Company login successful",
            token: token,
            company: {
                company_id: company.company_id,
                company_name: company.company_name,
                email: company.email,
                location: company.location
            }
        });


    });

};

module.exports = {
    registerCompany,
    loginCompany
};