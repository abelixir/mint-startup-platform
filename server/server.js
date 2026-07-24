// server.js
require("dotenv").config();
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");

const app = express();

// Middleware
app.use(cors({
  origin: ["http://localhost:3000", "http://localhost:5173"],
  credentials: true
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true }));

// Connect Database
connectDB();

// Import Routes (we will create these soon)
const authRoutes = require("./routes/auth");

// Routes
app.use("/api/auth", authRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to Digital Innovation Hub Ethiopia API",
    version: "1.0.0"
  });
});

app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working successfully! ✅"
  });
});

// 404 Handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("========================================");
  console.log(`🚀 Server Running on Port ${PORT}`);
  console.log(`🌐 http://localhost:${PORT}`);
  console.log("========================================");
});