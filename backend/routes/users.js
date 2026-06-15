const express = require("express");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

const sanitize = (user) => ({
  _id: user._id,
  name: user.name,
  email: user.email,
  department: user.department,
  semester: user.semester,
  bio: user.bio,
});

// GET my profile
router.get("/me", auth, async (req, res) => {
  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(sanitize(user));
});

// UPDATE my profile
router.put("/me", auth, async (req, res) => {
  const { name, department, semester, bio } = req.body;

  const user = await User.findById(req.user.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  if (name !== undefined) user.name = name;
  if (department !== undefined) user.department = department;
  if (semester !== undefined) user.semester = semester;
  if (bio !== undefined) user.bio = bio;

  await user.save();
  res.json(sanitize(user));
});

module.exports = router;
