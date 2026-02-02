import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import Video from "../models/Video.js";

const router = express.Router();

/**
 * GET channel details (protected)
 * /api/channel/me
 */
router.get("/me", protect, async (req, res) => {
  try {
    // videos uploaded by this channel name
    const videos = await Video.find({ channel: req.user.name }).sort({
      createdAt: -1,
    });

    res.json({
      name: req.user.name,
      subscribers: req.user.subscribers || 0,
      videos,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to load channel" });
  }
});

export default router;
