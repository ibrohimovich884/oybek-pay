import React, { useState } from "react";
import "../index.css";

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

      const data = await res.json(); // ✅ faqat 1 marta chaqiramiz

      if (!res.ok) {
        return alert(data.error || "Login failed");
      }

      if (!data.token) {
        return alert("❌ Server token qaytarmadi");
      }

      localStorage.setItem("token", data.token);
      console.log("✅ Token saqlandi:", data.token);

      if (onLogin) onLogin(); // parentni xabardor qilish
    } catch (err) {
      console.error("Login error:", err);
      alert("Network yoki server xatosi");
    }
  };

  return (
    <div>
      <h3>Login</h3>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="password"
      />
      <button onClick={doLogin}>Kirish</button>
    </div>
  );
}
