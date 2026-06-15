const express = require("express");
const Group = require("../models/Group");
const auth = require("../middleware/auth");

const router = express.Router();

// GET all groups
router.get("/", auth, async (req, res) => {
  const groups = await Group.find().sort({ createdAt: -1 });

  res.json(
    groups.map((g) => ({
      _id: g._id,
      name: g.name,
      description: g.description,
      membersCount: g.members.length,
      isMember: g.members.some((id) => id.toString() === req.user.id),
      createdAt: g.createdAt,
    }))
  );
});

// GET groups the current user has joined
router.get("/mine", auth, async (req, res) => {
  const groups = await Group.find({ members: req.user.id }).sort({ name: 1 });
  res.json(groups.map((g) => ({ _id: g._id, name: g.name })));
});

// CREATE group
router.post("/", auth, async (req, res) => {
  const { name, description } = req.body;
  if (!name || !name.trim()) {
    return res.status(400).json({ message: "Group name is required" });
  }

  const group = await Group.create({
    name,
    description: description || "",
    members: [req.user.id],
    createdBy: req.user.id,
  });

  res.status(201).json({
    _id: group._id,
    name: group.name,
    description: group.description,
    membersCount: group.members.length,
    isMember: true,
    createdAt: group.createdAt,
  });
});

// JOIN group
router.post("/:id/join", auth, async (req, res) => {
  const group = await Group.findById(req.params.id);
  if (!group) return res.status(404).json({ message: "Group not found" });

  if (!group.members.some((id) => id.toString() === req.user.id)) {
    group.members.push(req.user.id);
    await group.save();
  }

  res.json({ membersCount: group.members.length, isMember: true });
});

// LEAVE group
router.post("/:id/leave", auth, async (req, res) => {
  const group = await Group.findById(req.params.id);
  if (!group) return res.status(404).json({ message: "Group not found" });

  group.members = group.members.filter((id) => id.toString() !== req.user.id);
  await group.save();

  res.json({ membersCount: group.members.length, isMember: false });
});

module.exports = router;
