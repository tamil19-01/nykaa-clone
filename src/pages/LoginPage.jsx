import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { login } from "../features/auth/authSlice";
import { useNavigate, useLocation } from "react-router-dom";
import "./css/LoginPage.css";

export default function LoginPage() {
  const [username, setUsername] = useState("");
  const [admin, setAdmin] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // after login, go to previous page or home
  const from = (location.state && location.state.from) || "/";

  const doLogin = (e) => {
    e.preventDefault();
    if (!username) return alert("Enter username");
    dispatch(login({ username, isAdmin: admin }));
    navigate(from, { replace: true });
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  if (!email) {
    alert("Enter email");
    return;
  }

  const userData = {
    email,
    role: admin ? "admin" : "user",
  };

  dispatch(login(userData));

  // ✅ ROLE-BASED REDIRECT
  if (admin) {
    navigate("/admin");
  } else {
    navigate("/");
  }
};


  return (
    <div className="login-page container">
      <form className="login-card" onSubmit={doLogin}>
        <h2>Sign in</h2>
        <input placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <label className="admin-row">
          <input type="checkbox" checked={admin} onChange={(e) => setAdmin(e.target.checked)} /> Sign in as admin
        </label>
        <button className="btn" type="submit">Sign in</button>
      </form>
    </div>
  );
}
