require("dotenv").config();

const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const app = express();

// Connect Database
connectDB();

// Middleware
app.use(cors());

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// Default Route
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Welcome to MinT Startup Ecosystem API",
    version: "1.0.0"
  });
});

// Test API
app.get("/api/test", (req, res) => {
  res.json({
    success: true,
    message: "API is working successfully!"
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
  console.log("==================================");
  console.log(`Server Running on Port ${PORT}`);
  console.log(`http://localhost:${PORT}`);
  console.log("==================================");
});