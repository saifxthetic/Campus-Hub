const express = require("express");
const Post = require("../models/Post");
const auth = require("../middleware/auth");

const router = express.Router();

// GET all posts
router.get("/", auth, async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 }).populate("user", "name");

  res.json(
    posts.map((p) => ({
      _id: p._id,
      text: p.text,
      createdAt: p.createdAt,
      user: p.user,
      likesCount: p.likes.length,
      likedByMe: p.likes.some((id) => id.toString() === req.user.id),
      isOwner: p.user._id.toString() === req.user.id,
    }))
  );
});

// CREATE post
router.post("/", auth, async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ message: "Post text is required" });
  }

  const post = await Post.create({ user: req.user.id, text });
  const populated = await post.populate("user", "name");

  res.status(201).json({
    _id: populated._id,
    text: populated.text,
    createdAt: populated.createdAt,
    user: populated.user,
    likesCount: 0,
    likedByMe: false,
    isOwner: true,
  });
});

// LIKE / UNLIKE toggle
router.post("/:id/like", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const idx = post.likes.findIndex((id) => id.toString() === req.user.id);
  if (idx === -1) {
    post.likes.push(req.user.id);
  } else {
    post.likes.splice(idx, 1);
  }

  await post.save();
  res.json({ likesCount: post.likes.length, likedByMe: idx === -1 });
});

// DELETE post (owner only)
router.delete("/:id", auth, async (req, res) => {
  const post = await Post.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  if (post.user.toString() !== req.user.id) {
    return res.status(403).json({ message: "Not authorized" });
  }

  await post.deleteOne();
  res.json({ message: "Post deleted" });
});

module.exports = router;
