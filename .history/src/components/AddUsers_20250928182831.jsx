import React, { useState } from "react";

export default function AddUser() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [balance, setBalance] = useState("");

  const addUser = async () => {
    if (!username || !password) {
      return alert("Username va parolni kiriting");
    }

    const res = await fetch("http://localhost:3000/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        username,
        password,
        balance: balance ? parseFloat(balance) : 0,
      }),
    });

    const data = await res.json();
    if (res.ok) {
      alert(`✅ User qo‘shildi: ${data.username} (id=${data.id})`);
      setUsername("");
      setPassword("");
      setBalance("");
    } else {
      alert("❌ Xato: " + (data.error || "Server xatosi"));
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h3>➕ Yangi user qo‘shish</h3>
      <input
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        placeholder="Username"
      />
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        placeholder="Parol"
      />
      <input
        type="number"
        value={balance}
        onChange={(e) => setBalance(e.target.value)}
        placeholder="Boshlang‘ich balans"
      />
      <button onClick={addUser}>Qo‘shish</button>
    </div>
  );
}
