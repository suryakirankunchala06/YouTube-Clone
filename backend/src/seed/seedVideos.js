import dotenv from "dotenv";
import mongoose from "mongoose";
import Video from "../models/Video.js";

dotenv.config();

await mongoose.connect(process.env.MONGO_URI);

await Video.deleteMany();

await Video.insertMany([
  {
    title: "Learn React in 30 Minutes",
    channel: "Code with John",
    category: "React",
    thumbnail: "https://img.youtube.com/vi/hQAHSlTtcmY/hqdefault.jpg",
    views: 15200,
    likes: 0,
    dislikes: 0,
  },
  {
    title: "JavaScript Crash Course",
    channel: "JS Master",
    category: "JavaScript",
    thumbnail: "https://img.youtube.com/vi/W6NZfCO5SIk/hqdefault.jpg",
    views: 9800,
  },
  {
    title: "MongoDB Tutorial for Beginners",
    channel: "Database Hub",
    category: "MongoDB",
    thumbnail: "https://img.youtube.com/vi/c2M-rlkkT5o/hqdefault.jpg",
    views: 6500,
  },
  {
    title: "Node.js + Express API in 24 Minutes",
    channel: "Backend King",
    category: "Node",
    thumbnail: "https://img.youtube.com/vi/ha_leEpnT30/hqdefault.jpg",
    views: 11200,
  },
  {
    title: "CSS Flexbox in 15 Minutes",
    channel: "UI Academy",
    category: "CSS",
    thumbnail: "https://img.youtube.com/vi/fYq5PXgSsbE/hqdefault.jpg",
    views: 4300,
  },
  {
    title: "React Router - Complete Tutorial",
    channel: "React Pro",
    category: "React",
    thumbnail: "https://img.youtube.com/vi/oTIJunBa6MA/hqdefault.jpg",
    views: 8700,
  },
  {
    title: "How to use map() filter() reduce()",
    channel: "JS Daily",
    category: "JavaScript",
    thumbnail: "https://img.youtube.com/vi/PojpwEbOQJg/hqdefault.jpg",
    views: 10400,
  },
  {
    title: "MongoDB CRUD Operations",
    channel: "Mongo Expert",
    category: "MongoDB",
    thumbnail: "https://img.youtube.com/vi/ofme2o29ngU/hqdefault.jpg&",
    views: 7200,
  },
]);

console.log("Videos Inserted Successfully ✅");

process.exit();