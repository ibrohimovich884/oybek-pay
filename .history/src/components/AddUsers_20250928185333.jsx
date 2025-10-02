import React, { useState } from "react";
import "../index.css"; // login cssdan foydalanish uchun

export default function AddUser() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const addUser = async () => {
    if (!username || !password) {
      return alert("Username va parol shart!");
    }

    try {
      const res = await fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          username, 
          password, 
          phone, 
          email, 
          balance: 0 
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        return alert("❌ Xato: " + (data.error || "Ro‘yxatdan o‘tishda xatolik"));
      }

      alert("✅ User yaratildi: " + data.username);
      setUsername("");
      setPassword("");
      setPhone("");
      setEmail("");
    } catch (err) {
      console.error("Register error:", err);
      alert("Server yoki network xatosi");
    }
  };

  return (
    <div className="login-container">
      <h3 className="login-title">🆕 Ro‘yxatdan o‘tish</h3>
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
      <input
        type="text"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="Telefon (ixtiyoriy)"
        className="login-input"
      />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Email (ixtiyoriy)"
        className="login-input"
      />
      <button onClick={addUser} className="login-btn">
        Ro‘yxatdan o‘tish
      </button>
    </div>
  );
}
