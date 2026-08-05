import express from "express";
import Video from "../models/Video.js";

const router = express.Router();

/* GET all videos */
router.get("/", async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });

    console.log("Videos found:", videos.length);

    res.json(videos);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

/* GET single video by id */
router.get("/:id", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    res.json(video);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

/* LIKE video */
router.put("/:id/like", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.likes += 1;
    await video.save();

    res.json({ likes: video.likes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

/* DISLIKE video */
router.put("/:id/dislike", async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.dislikes += 1;
    await video.save();

    res.json({ dislikes: video.dislikes });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});

export default router;