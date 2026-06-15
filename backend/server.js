require("dotenv").config();

const path = require("path");
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose"); // ✅ FIX ADDED

const connectDB = require("./config/db");

const authRoutes = require("./routes/auth");
const userRoutes = require("./routes/users");
const postRoutes = require("./routes/posts");
const noteRoutes = require("./routes/notes");
const groupRoutes = require("./routes/groups");
const messageRoutes = require("./routes/messages");

const app = express();

app.use(cors());
app.use(express.json());

// Serve uploaded note files
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// API routes
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/notes", noteRoutes);
app.use("/api/groups", groupRoutes);
app.use("/api/messages", messageRoutes);

app.get("/", (req, res) => {
  res.json({ message: "CampusHub API is running" });
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  console.log("DB NAME:", mongoose.connection.name); // ✅ moved inside after connection

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});