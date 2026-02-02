import express from "express";
import Comment from "../models/Comment.js";

const router = express.Router();

/* GET comments by videoId */
router.get("/:videoId", async (req, res) => {
  try {
    const comments = await Comment.find({ videoId: req.params.videoId }).sort({
      createdAt: -1,
    });
    res.json(comments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ADD comment */
router.post("/", async (req, res) => {
  try {
    const { videoId, userName, text } = req.body;

    if (!videoId || !userName || !text) {
      return res.status(400).json({ message: "All fields required" });
    }

    const newComment = new Comment({ videoId, userName, text });
    await newComment.save();

    res.status(201).json(newComment);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* UPDATE comment */
router.put("/:id", async (req, res) => {
  try {
    const { text } = req.body;

    const updated = await Comment.findByIdAndUpdate(
      req.params.id,
      { text },
      { new: true }
    );

    res.json(updated);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* DELETE comment */
router.delete("/:id", async (req, res) => {
  try {
    await Comment.findByIdAndDelete(req.params.id);
    res.json({ message: "Comment deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
  