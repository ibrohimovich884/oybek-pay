import React, { useState } from "react";

export default function AddUser() {
  const [username, setUsername] = useState("");

  const addUser = async () => {
    if (!username) return alert("Username yoz!");
    const res = await fetch("http://localhost:3000/users", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, balance: 0 }),
    });
    const data = await res.json();
    alert("User qo‘shildi: " + data.username);
    setUsername("");
  };

  return (
    <div>
      <h2>➕ Yangi user</h2>
      <input
        type="text"
        placeholder="username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />
      <button onClick={addUser}>Qo‘shish</button>
    </div>
  );
}
