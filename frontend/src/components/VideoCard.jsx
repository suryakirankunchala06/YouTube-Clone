import React from "react";
import { useNavigate } from "react-router-dom";

export default function VideoCard({ video }) {
  const navigate = useNavigate();

  return (
    <div className="videoCard" onClick={() => navigate(`/watch/${video.id}`)}>
      <div className="thumbBox">
        <img className="thumbImg" src={video.thumbnail} alt={video.title} />
      </div>

      <div className="videoInfo">
        <h4 className="videoTitle">{video.title}</h4>
        <p className="videoChannel">{video.channel}</p>
        <p className="videoViews">{video.views} views</p>
      </div>
    </div>
  );
}
