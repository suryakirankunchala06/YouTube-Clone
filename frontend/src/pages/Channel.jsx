import { useAuth } from "../context/AuthContext";
import videos  from "../data/videos";
import VideoCard from "../components/VideoCard";

export default function Channel() {
  const { user } = useAuth();

  const myChannelVideos = videos.filter((v) => v.channel === "Code with John");

  return (
    <div style={{ padding: "20px", color: "white" }}>
      <h1 style={{ marginBottom: "6px" }}>
        {user?.name ? `${user.name}'s Channel` : "My Channel"}
      </h1>

      <p style={{ opacity: 0.7, marginTop: "0px" }}>Subscribers: 0</p>

      <h2 style={{ marginTop: "20px" }}>Videos</h2>

      <div className="videoGrid" style={{ marginTop: "10px" }}>
        {myChannelVideos.map((video) => (
          <VideoCard key={video.id} video={video} />
        ))}
      </div>
    </div>
  );
}
