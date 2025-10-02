import React, { useEffect, useState } from "react";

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
    <div>
      <h2>👤 Users</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>
            {u.username} — 💰 {u.balance} so‘m
          </li>
        ))}
      </ul>
      <button onClick={loadUsers}>🔄 Refresh</button>
    </div>
  );
}
