import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState("login");

  // Login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // Register
  const [name, setName] = useState("");
  const [gmail, setGmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [regPass, setRegPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    const success = await login(email, password);

    if (success) {
      navigate("/");
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();

    if (regPass !== confirmPass) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    const success = await register(
      name,
      gmail,
      mobile,
      regPass,
      confirmPass
    );

    if (success) {
      navigate("/");
    }
  };

  return (
    <div className="authPage">
      <div className="authBox">
        <h2>{mode === "login" ? "Login" : "Register"}</h2>

        <div className="authTabs">
          <button
            className={mode === "login" ? "tab active" : "tab"}
            onClick={() => setMode("login")}
          >
            Login
          </button>

          <button
            className={mode === "register" ? "tab active" : "tab"}
            onClick={() => setMode("register")}
          >
            Register
          </button>
        </div>

        {mode === "login" ? (
          <form className="authForm" onSubmit={handleLogin}>
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button className="submitBtn">
              Login
            </button>
          </form>
        ) : (
          <form className="authForm" onSubmit={handleRegister}>
            <label>Name</label>

            <input
              type="text"
              placeholder="Enter Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />

            <label>Email</label>

            <input
              type="email"
              placeholder="Enter Email"
              value={gmail}
              onChange={(e) => setGmail(e.target.value)}
              required
            />

            <label>Mobile Number</label>

            <input
              type="text"
              placeholder="Enter Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              required
            />

            <label>Password</label>

            <input
              type="password"
              placeholder="Enter Password"
              value={regPass}
              onChange={(e) => setRegPass(e.target.value)}
              required
            />

            <label>Confirm Password</label>

            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              required
            />

            <button className="submitBtn">
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}