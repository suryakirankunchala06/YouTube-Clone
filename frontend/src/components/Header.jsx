import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Header({ search, setSearch, toggleSidebar }) {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <div className="header">
      <div className="headerLeft">
        <button className="menuBtn" onClick={toggleSidebar}>
          ☰
        </button>

        <h2 className="logo" onClick={() => navigate("/")}>
          YouTubeClone
        </h2>
      </div>

      <div className="headerCenter">
        <input
          className="searchInput"
          placeholder="Search videos..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="headerRight">
        {user ? (
          <>
            <button className="authBtn" onClick={() => navigate("/channel")}>
              Channel
            </button>
            <button className="authBtn" onClick={logout}>
              Logout
            </button>
          </>
        ) : (
          <button className="authBtn" onClick={() => navigate("/auth")}>
            Login
          </button>
        )}
      </div>
    </div>
  );
}

export default Header;
