import React from "react";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user } = useAuth();

  return (
    <div style={{ color: "white" }}>
      <h2>Profile</h2>
      <p>Email: {user?.email}</p>
      <p>Name: {user?.name || "Not set"}</p>
      <p>Mobile: {user?.mobile || "Not set"}</p>
    </div>
  );
}
