import React, { useState } from "react";
import "../index.css"

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const doLogin = async () => {
    try {
      const res = await fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        return alert(data.error || "Login failed");
      }

      if (!data.token) {
        return alert("❌ Server token qaytarmadi");
      }

      localStorage.setItem("token", data.token);
      console.log("✅ Token saqlandi:", data.token);

      if (onLogin) onLogin();
    } catch (err) {
      console.error("Login error:", err);
      alert("Network yoki server xatosi");
    }
  };

    return (
  <div className="login-container">
    <h3 className="login-title">🔐 Tizimga kirish</h3>
    <input
      value={username}
      onChange={(e) => setUsername(e.target.value)}
      placeholder="Username"
      className="login-input"
    />
    <input
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
      placeholder="Parol"
      className="login-input"
    />
    <button onClick={doLogin} className="login-btn">
      Kirish
    </button>
    <p className="login-text">
      Akkaunt yo‘qmi?{" "}
      <button onClick={() => setMode("register")}>Ro‘yxatdan o‘tish</button>
    </p>
  </div>
);

}
