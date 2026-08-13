const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    university: {
        type: String,
        default: ""
    },

    department: {
        type: String,
        default: ""
    },

    semester: {
        type: Number,
        default: 1
    },

    hostel: {
        type: String,
        default: ""
    },

    personality: {
        type: [Number],
        default: []
    },

    lifestyle: {
        type: [Number],
        default: []
    },

    profilePhoto: {
        type: String,
        default: "images/avatar1.png"
    }
}, {
    timestamps: true
});

module.exports = mongoose.model("Student", studentSchema);