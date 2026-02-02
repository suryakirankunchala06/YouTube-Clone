import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import  videos  from "../data/videos";

export default function Watch() {
  const { id } = useParams();
  const navigate = useNavigate();

  const video = videos.find((v) => v.id === id);

  const suggested = videos.filter((v) => v.id !== id);

  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(0);

  const [subscribed, setSubscribed] = useState(false);

  const [comments, setComments] = useState([
    { id: 1, text: "Nice video!" },
    { id: 2, text: "Good explanation 🔥" },
  ]);

  const [commentText, setCommentText] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingText, setEditingText] = useState("");

  if (!video) {
    return <p style={{ color: "white" }}>Video not found</p>;
  }

  const handleLike = () => {
    if (liked) {
      setLikeCount((prev) => prev - 1);
      setLiked(false);
    } else {
      setLikeCount((prev) => prev + 1);
      setLiked(true);
    }
  };

  const addComment = () => {
    if (!commentText.trim()) return;

    setComments([...comments, { id: Date.now(), text: commentText }]);
    setCommentText("");
  };

  const deleteComment = (cid) => {
    setComments(comments.filter((c) => c.id !== cid));
  };

  const startEdit = (comment) => {
    setEditingId(comment.id);
    setEditingText(comment.text);
  };

  const saveEdit = () => {
    setComments(
      comments.map((c) =>
        c.id === editingId ? { ...c, text: editingText } : c
      )
    );
    setEditingId(null);
    setEditingText("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingText("");
  };

  return (
    <div className="watchPage">
      {/* LEFT SIDE */}
      <div className="watchLeft">
        <button className="backBtn" onClick={() => navigate("/")}>
          ← Back
        </button>

        <div className="videoPlayerBox">
          <h2 className="videoTitle">{video.title}</h2>

          <div className="videoPlayer">video</div>

          <div className="videoActions">
            <button
              className={`actionBtn ${liked ? "activeBtn" : ""}`}
              onClick={handleLike}
            >
              👍 Like ({likeCount})
            </button>

            <button
              className={`subscribeBtn ${subscribed ? "subscribed" : ""}`}
              onClick={() => setSubscribed(!subscribed)}
            >
              {subscribed ? "Subscribed" : "Subscribe"}
            </button>
          </div>

          <div style={{ marginTop: "15px", opacity: 0.85 }}>
            <p style={{ margin: "0px", fontWeight: "bold" }}>{video.channel}</p>
            <p style={{ margin: "6px 0px 0px 0px", opacity: 0.7 }}>
              {video.views} views
            </p>
          </div>
        </div>

        {/* COMMENTS */}
        <div className="commentsBox">
          <h3 className="commentsTitle">Comments</h3>

          <div className="commentInputRow">
            <input
              className="commentInput"
              placeholder="Add a comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button className="commentBtn" onClick={addComment}>
              Comment
            </button>
          </div>

          {comments.map((c) => (
            <div key={c.id} className="commentItem">
              {editingId === c.id ? (
                <>
                  <input
                    className="commentInput"
                    value={editingText}
                    onChange={(e) => setEditingText(e.target.value)}
                  />

                  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <button className="commentBtn" onClick={saveEdit}>
                      Save
                    </button>
                    <button className="actionBtn" onClick={cancelEdit}>
                      Cancel
                    </button>
                  </div>
                </>
              ) : (
                <>
                  <p className="commentText">{c.text}</p>

                  <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
                    <button className="actionBtn" onClick={() => startEdit(c)}>
                      Edit
                    </button>
                    <button className="actionBtn" onClick={() => deleteComment(c.id)}>
                      Delete
                    </button>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="watchRight">
        <h3 className="suggestedTitle">Suggested Videos</h3>

        <div className="suggestedList">
          {suggested.map((v) => (
            <div
              key={v.id}
              className="suggestedCard"
              onClick={() => navigate(`/watch/${v.id}`)}
            >
              <img src={v.thumbnail} alt={v.title} className="suggestedThumb" />
              <div className="suggestedInfo">
                <p className="suggestedVideoTitle">{v.title}</p>
                <p className="suggestedChannel">{v.channel}</p>
                <p className="suggestedViews">{v.views} views</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
