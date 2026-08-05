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
    thumbnail: "/vite.svg",
    views: 15200,
    likes: 0,
    dislikes: 0,
  },
  {
    title: "JavaScript Crash Course",
    channel: "JS Master",
    category: "JavaScript",
    thumbnail: "/vite.svg",
    views: 9800,
  },
  {
    title: "MongoDB Tutorial for Beginners",
    channel: "Database Hub",
    category: "MongoDB",
    thumbnail: "/vite.svg",
    views: 6500,
  },
  {
    title: "Node.js + Express API in 20 Minutes",
    channel: "Backend King",
    category: "Node",
    thumbnail: "/vite.svg",
    views: 11200,
  },
  {
    title: "CSS Flexbox in 15 Minutes",
    channel: "UI Academy",
    category: "CSS",
    thumbnail: "/vite.svg",
    views: 4300,
  },
  {
    title: "React Router DOM Full Guide",
    channel: "React Pro",
    category: "React",
    thumbnail: "/vite.svg",
    views: 8700,
  },
  {
    title: "JavaScript Array Methods Explained",
    channel: "JS Daily",
    category: "JavaScript",
    thumbnail: "/vite.svg",
    views: 10400,
  },
  {
    title: "MongoDB CRUD Operations",
    channel: "Mongo Expert",
    category: "MongoDB",
    thumbnail: "/vite.svg",
    views: 7200,
  },
]);

console.log("Videos Inserted Successfully ✅");

process.exit();