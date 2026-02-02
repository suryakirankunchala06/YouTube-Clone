import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Auth() {
  const navigate = useNavigate();
  const { login, register } = useAuth();

  const [mode, setMode] = useState("login");

  // login
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // register
  const [name, setName] = useState("");
  const [gmail, setGmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [regPass, setRegPass] = useState("");
  const [confirmPass, setConfirmPass] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    login(email, password);
    navigate("/");
  };

  const handleRegister = (e) => {
    e.preventDefault();

    if (regPass !== confirmPass) {
      alert("Password and Confirm Password did not match!");
      return;
    }

    register(name, gmail, mobile, regPass);
    navigate("/");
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
          <form onSubmit={handleLogin} className="authForm">
            <label>Email</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter Gmail"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Password"
              required
            />

            <button className="submitBtn" type="submit">
              Login
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="authForm">
            <label>Name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter Name"
              required
            />

            <label>Gmail</label>
            <input
              value={gmail}
              onChange={(e) => setGmail(e.target.value)}
              placeholder="Enter Gmail"
              required
            />

            <label>Mobile Number</label>
            <input
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="Enter Mobile Number"
              required
            />

            <label>Password</label>
            <input
              type="password"
              value={regPass}
              onChange={(e) => setRegPass(e.target.value)}
              placeholder="Enter Password"
              required
            />

            <label>Confirm Password</label>
            <input
              type="password"
              value={confirmPass}
              onChange={(e) => setConfirmPass(e.target.value)}
              placeholder="Confirm Password"
              required
            />

            <button className="submitBtn" type="submit">
              Register
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
