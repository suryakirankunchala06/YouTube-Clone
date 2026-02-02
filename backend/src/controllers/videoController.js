import Video from "../models/Video.js";

// GET ALL VIDEOS
export const getVideos = async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    return res.status(200).json(videos);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// GET SINGLE VIDEO
export const getVideoById = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    return res.status(200).json(video);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// LIKE VIDEO
export const likeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.likes += 1;
    await video.save();

    return res.status(200).json({ message: "Liked", likes: video.likes });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// DISLIKE VIDEO
export const dislikeVideo = async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);

    if (!video) {
      return res.status(404).json({ message: "Video not found" });
    }

    video.dislikes += 1;
    await video.save();

    return res.status(200).json({ message: "Disliked", dislikes: video.dislikes });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
