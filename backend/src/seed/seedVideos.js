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
    thumbnail: "https://www.youtube.com/watch?v=hQAHSlTtcmY&t=21s",
    views: 15200,
    likes: 0,
    dislikes: 0,
  },
  {
    title: "JavaScript Crash Course",
    channel: "JS Master",
    category: "JavaScript",
    thumbnail: "https://www.youtube.com/watch?v=W6NZfCO5SIk&t=22s",
    views: 9800,
  },
  {
    title: "MongoDB Tutorial for Beginners",
    channel: "Database Hub",
    category: "MongoDB",
    thumbnail: "https://www.youtube.com/watch?v=c2M-rlkkT5o",
    views: 6500,
  },
  {
    title: "Node.js + Express API in 24 Minutes",
    channel: "Backend King",
    category: "Node",
    thumbnail: "https://www.youtube.com/watch?v=ha_leEpnT30&t=28s",
    views: 11200,
  },
  {
    title: "CSS Flexbox in 15 Minutes",
    channel: "UI Academy",
    category: "CSS",
    thumbnail: "https://www.youtube.com/watch?v=fYq5PXgSsbE&t=25s",
    views: 4300,
  },
  {
    title: "React Router - Complete Tutorial",
    channel: "React Pro",
    category: "React",
    thumbnail: "https://www.youtube.com/watch?v=oTIJunBa6MA",
    views: 8700,
  },
  {
    title: "How to use map() filter() reduce()",
    channel: "JS Daily",
    category: "JavaScript",
    thumbnail: "https://www.youtube.com/watch?v=PojpwEbOQJg",
    views: 10400,
  },
  {
    title: "MongoDB CRUD Operations",
    channel: "Mongo Expert",
    category: "MongoDB",
    thumbnail: "https://www.youtube.com/watch?v=ofme2o29ngU&t=15s",
    views: 7200,
  },
]);

console.log("Videos Inserted Successfully ✅");

process.exit();