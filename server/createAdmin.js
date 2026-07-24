// createAdmin.js
require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const createAdmin = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    // Delete old admin
    const db = mongoose.connection.db;
    await db.collection("users").deleteOne({ email: "admin@dih.gov.et" });
    console.log("Old admin deleted");

    // Manually hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash("admin12345", salt);

    // Direct insert (bypasses Mongoose schema middleware)
    const result = await db.collection("users").insertOne({
      fullName: "System Administrator",
      email: "admin@dih.gov.et",
      password: hashedPassword,
      role: "admin",
      createdAt: new Date(),
      updatedAt: new Date()
    });

    console.log("✅ Admin Created Successfully!");
    console.log("=====================================");
    console.log("Email    :", "admin@dih.gov.et");
    console.log("Password :", "admin12345");
    console.log("ID       :", result.insertedId);
    console.log("=====================================");

  } catch (error) {
    console.error("❌ Error:", error.message);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
};

createAdmin();