import { useMemo, useState } from "react";
import VideoCard from "../components/VideoCard";
import videos from "../data/videos";

const categories = ["All", "React", "JavaScript", "MongoDB", "Node", "CSS"];

export default function Home({ searchQuery = "" }) {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredVideos = useMemo(() => {
    const query = (searchQuery || "").toLowerCase();

    return videos.filter((v) => {
      const matchesSearch = v.title.toLowerCase().includes(query);
      const matchesCategory =
        activeCategory === "All" || v.category === activeCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchQuery, activeCategory]);

  return (
    <div className="homePage">
      {/* ✅ Category Filter (FIXED to match CSS) */}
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

      {/* Video Grid */}
      <div className="videoGrid">
        {filteredVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
