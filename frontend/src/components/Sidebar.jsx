import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar({ isOpen, closeSidebar }) {
  const { user } = useAuth();

  return (
    <div className={`sidebar ${isOpen ? "" : "closed"}`}>
      <Link
        to="/"
        className="sideItem"
        onClick={() => closeSidebar && closeSidebar()}
      >
        Home
      </Link>

      <Link
        to="/trending"
        className="sideItem"
        onClick={() => closeSidebar && closeSidebar()}
      >
        Trending
      </Link>

      <Link
        to="/subscriptions"
        className="sideItem"
        onClick={() => closeSidebar && closeSidebar()}
      >
        Subscriptions
      </Link>

      <Link
        to="/library"
        className="sideItem"
        onClick={() => closeSidebar && closeSidebar()}
      >
        Library
      </Link>

      {/* My Channel only after login */}
      {user && (
        <Link
          to="/channel"
          className="sideItem"
          onClick={() => closeSidebar && closeSidebar()}
        >
          My Channel
        </Link>
      )}
    </div>
  );
}
