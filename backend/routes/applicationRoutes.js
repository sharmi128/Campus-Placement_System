const express = require("express");
const router = express.Router();

const {
    applyJob,
    getApplications,
    updateStatus
} = require("../controllers/applicationController");


// Student apply job
router.post("/apply", applyJob);


// View applications
router.get("/all", getApplications);


// Update application status
router.put("/status/:id", updateStatus);


module.exports = router;