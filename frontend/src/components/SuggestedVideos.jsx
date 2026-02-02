import { useNavigate } from "react-router-dom";

export default function SuggestedVideos({ videos = [] }) {
  const navigate = useNavigate();

  return (
    <div className="suggestedList">
      {videos.map((v) => (
        <div
          key={v.id}
          className="suggestedCard"
          onClick={() => navigate(`/watch/${v.id}`)}
        >
          <img className="suggestedThumb" src={v.thumbnail} alt={v.title} />

          <div className="suggestedInfo">
            <p className="suggestedVideoTitle">{v.title}</p>
            <p className="suggestedChannel">{v.channel}</p>
            <p className="suggestedViews">{v.views} views</p>
          </div>
        </div>
      ))}
    </div>
  );
}
