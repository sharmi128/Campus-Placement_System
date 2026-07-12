const express = require("express");
const router = express.Router();

const { registerStudent, loginStudent } = require("../controllers/studentController");

const verifyToken = require("../middleware/authMiddleware");


router.post("/register", registerStudent);

router.post("/login", loginStudent);


router.get("/profile", verifyToken, (req, res) => {

    res.json({
        message: "Student profile accessed",
        user: req.student
    });

});


module.exports = router;