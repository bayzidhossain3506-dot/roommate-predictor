const express = require("express");
const router = express.Router();

const Student = require("../models/Student");

// Save Student Data
router.post("/", async (req, res) => {

    try {

        const student = new Student(req.body);

        await student.save();

        res.status(201).json({
            success: true,
            message: "Student saved successfully",
            student
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

});

module.exports = router;