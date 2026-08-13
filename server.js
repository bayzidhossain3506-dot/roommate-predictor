const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const connectDB = require("./config/db");

// Routes
const authRoutes = require("./routes/auth");
const profileRoutes = require("./routes/profile");
const studentRoutes = require("./routes/students");
const studentDataRoutes = require("./routes/studentData");

const app = express();

// ===============================
// Connect MongoDB
// ===============================
connectDB();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// API Routes
// ===============================
app.use("/api/auth", authRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/students", studentRoutes);
app.use("/api/student", studentDataRoutes);

// ===============================
// Test Route
// ===============================
app.get("/", (req, res) => {
    res.send("🚀 RoomMate AI Backend Running");
});

// ===============================
// Start Server
// ===============================
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});