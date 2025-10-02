import React, { useState } from "react";

export default function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const doLogin = async () => {
    const res = await fetch("http://localhost:3000/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });
    if (!res.ok) {
      const err = await res.json();
      return alert(err.error || "Login failed");
    }
    const data = await res.json();
    localStorage.setItem("token", data.token);
    onLogin(); // parentni xabardor qilish uchun (yangilash)
  };

  return (
    <div>
      <h3>Login</h3>
      <input value={username} onChange={e=>setUsername(e.target.value)} placeholder="username" />
      <input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="password" />
      <button onClick={doLogin}>Kirish</button>
    </div>
  );
}
