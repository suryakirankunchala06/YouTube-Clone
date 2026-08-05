import { useEffect, useMemo, useState } from "react";
import VideoCard from "../components/VideoCard";

const categories = ["All", "React", "JavaScript", "MongoDB", "Node", "CSS"];

export default function Home({ searchQuery = "" }) {
  const [activeCategory, setActiveCategory] = useState("All");
  const [videos, setVideos] = useState([]);

  // Fetch videos from backend
  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/api/videos`)
      .then((res) => res.json())
      .then((data) => setVideos(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredVideos = useMemo(() => {
    const query = (searchQuery || "").toLowerCase();

    return videos.filter((v) => {
      const matchesSearch = v.title.toLowerCase().includes(query);
      const matchesCategory =
        activeCategory === "All" || v.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [videos, searchQuery, activeCategory]);

  return (
    <div className="homePage">
      <div className="categoryRow">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`catBtn ${activeCategory === cat ? "active" : ""}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="videoGrid">
        {filteredVideos.map((video) => (
          <VideoCard key={video._id} video={video} />
        ))}
      </div>
    </div>
  );
}