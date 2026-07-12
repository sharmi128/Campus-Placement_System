const express = require("express");
const cors = require("cors");
require("dotenv").config();

require("./config/db");

const studentRoutes = require("./routes/studentRoutes");
const companyRoutes = require("./routes/companyRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");


const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Routes
app.use("/students", studentRoutes);
app.use("/companies", companyRoutes);
app.use("/jobs", jobRoutes);
app.use("/applications", applicationRoutes);


// Test API
app.get("/", (req, res) => {
    res.send("Welcome to Campus Placement Management System");
});


// Server Start
app.listen(5000, () => {
    console.log("Server is running on port 5000");
});