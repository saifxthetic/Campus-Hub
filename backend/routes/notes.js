const express = require("express");
const path = require("path");
const fs = require("fs");
const multer = require("multer");
const Note = require("../models/Note");
const auth = require("../middleware/auth");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadDir),
  filename: (req, file, cb) => {
    const unique = `${Date.now()}-${Math.round(Math.random() * 1e9)}`;
    cb(null, `${unique}-${file.originalname}`);
  },
});

const upload = multer({ storage, limits: { fileSize: 20 * 1024 * 1024 } });

// GET all notes
router.get("/", auth, async (req, res) => {
  const notes = await Note.find().sort({ createdAt: -1 }).populate("uploadedBy", "name");

  res.json(
    notes.map((n) => ({
      _id: n._id,
      title: n.title,
      subject: n.subject,
      semester: n.semester,
      fileName: n.fileName,
      fileUrl: `/uploads/${path.basename(n.filePath)}`,
      uploadedBy: n.uploadedBy,
      createdAt: n.createdAt,
      isOwner: n.uploadedBy._id.toString() === req.user.id,
    }))
  );
});

// UPLOAD note
router.post("/", auth, upload.single("file"), async (req, res) => {
  try {
    const { title, subject, semester } = req.body;

    if (!title || !subject || !semester || !req.file) {
      return res.status(400).json({ message: "Title, subject, semester and file are required" });
    }

    const note = await Note.create({
      title,
      subject,
      semester,
      fileName: req.file.originalname,
      filePath: req.file.path,
      uploadedBy: req.user.id,
    });

    const populated = await note.populate("uploadedBy", "name");

    res.status(201).json({
      _id: populated._id,
      title: populated.title,
      subject: populated.subject,
      semester: populated.semester,
      fileName: populated.fileName,
      fileUrl: `/uploads/${path.basename(populated.filePath)}`,
      uploadedBy: populated.uploadedBy,
      createdAt: populated.createdAt,
      isOwner: true,
    });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// DELETE note (owner only)
router.delete("/:id", auth, async (req, res) => {
  const note = await Note.findById(req.params.id);
  if (!note) return res.status(404).json({ message: "Note not found" });

  if (note.uploadedBy.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized" });
  }

  if (fs.existsSync(note.filePath)) fs.unlinkSync(note.filePath);
  await note.deleteOne();

  res.json({ message: "Note deleted" });
});

module.exports = router;
