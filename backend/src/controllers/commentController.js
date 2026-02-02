import Comment from "../models/Comment.js";

// GET COMMENTS FOR VIDEO
export const getComments = async (req, res) => {
  try {
    const comments = await Comment.find({ videoId: req.params.videoId }).sort({
      createdAt: -1,
    });

    return res.status(200).json(comments);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// ADD COMMENT
export const addComment = async (req, res) => {
  try {
    const { userName, text } = req.body;

    if (!userName || !text) {
      return res.status(400).json({ message: "userName and text are required" });
    }

    const comment = await Comment.create({
      videoId: req.params.videoId,
      userName,
      text,
    });

    return res.status(201).json(comment);
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};
