import mongoose from "mongoose";

const videoSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    channel: { type: String, required: true },
    category: { type: String, required: true },

    // for now dummy thumbnail & url (later real upload)
    thumbnail: { type: String, default: "/vite.svg" },
    videoUrl: { type: String, default: "" },

    views: { type: Number, default: 0 },

    likes: { type: Number, default: 0 },
    dislikes: { type: Number, default: 0 },
  },
  { timestamps: true }
);

const Video = mongoose.model("Video", videoSchema);
export default Video;
