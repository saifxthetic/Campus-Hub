const express = require("express");
const Message = require("../models/Message");
const Group = require("../models/Group");
const auth = require("../middleware/auth");

const router = express.Router();

// GET messages for a room ("general" or a group's _id)
router.get("/:room", auth, async (req, res) => {
  const { room } = req.params;

  const messages = await Message.find({ room })
    .sort({ createdAt: 1 })
    .limit(200)
    .populate("sender", "name");

  res.json(
    messages.map((m) => ({
      _id: m._id,
      text: m.text,
      createdAt: m.createdAt,
      sender: m.sender,
      isMine: m.sender._id.toString() === req.user.id,
    }))
  );
});

// SEND message
router.post("/:room", auth, async (req, res) => {
  const { room } = req.params;
  const { text } = req.body;

  if (!text || !text.trim()) {
    return res.status(400).json({ message: "Message text is required" });
  }

  // If the room is a group, ensure the sender is a member
  if (room !== "general") {
    const group = await Group.findById(room).catch(() => null);
    if (group && !group.members.some((id) => id.toString() === req.user.id)) {
      return res.status(403).json({ message: "Join the group to chat" });
    }
  }

  const message = await Message.create({ room, sender: req.user.id, text });
  const populated = await message.populate("sender", "name");

  res.status(201).json({
    _id: populated._id,
    text: populated.text,
    createdAt: populated.createdAt,
    sender: populated.sender,
    isMine: true,
  });
});

module.exports = router;
