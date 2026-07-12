const express = require("express");
const router = express.Router();

const { createJob, getJobs,updateJob,deleteJob } = require("../controllers/jobController");


router.post("/create", createJob);
router.get("/all", getJobs);
router.put("/update/:id", updateJob);
router.delete("/delete/:id", deleteJob);

module.exports = router;