import React from "react";
import { useNavigate } from "react-router-dom";

export default function ProtectedMessage() {
  const navigate = useNavigate();

  return (
    <div style={{ color: "white", padding: "20px" }}>
      <h2>Please login to continue</h2>
      <button
        style={{
          marginTop: "10px",
          padding: "10px 14px",
          borderRadius: "10px",
          border: "none",
          cursor: "pointer",
          fontWeight: "bold",
        }}
        onClick={() => navigate("/auth")}
      >
        Go to Login
      </button>
    </div>
  );
}
