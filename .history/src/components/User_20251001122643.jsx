import React, { useEffect, useState } from "react";
import "../index.css";

export default function Users() {
  const [users, setUsers] = useState([]);

  const loadUsers = async () => {
    const res = await fetch("http://localhost:3000/users");
    const data = await res.json();
    setUsers(data);
  };

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <div className="users-card">
      <div className="users-header">
        <h2>👤 Users</h2>
        <button className="refresh-btn" onClick={loadUsers}>
          🔄 Refresh
        </button>
      </div>

      <ul className="users-list">
        {users.map((u) => (
          <li key={u.id} className="user-item">
            <span className="user-name">{u.username}</span>
            <span className="user-balance">💰 {u.balance.toLocaleString()} so‘m</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
