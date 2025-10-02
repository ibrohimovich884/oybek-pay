import React, { useState, useEffect } from "react";
import Users from "./components/User";
import AddUser from "./components/AddUsers";
import Transfer from "./components/Transfer";
import Login from "./components/Login"; // ✅ Login import qildik

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));

  // Login muvaffaqiyatli bo‘lsa chaqiriladi
  const handleLogin = () => {
    setToken(localStorage.getItem("token"));
  };

  // Logout qilish uchun
  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>💳 MyClick</h1>

      {!token ? (
        // ✅ Agar token bo‘lmasa faqat Login ko‘rsatamiz
        <Login onLogin={handleLogin} />
      ) : (
        <>
          <button 
            onClick={handleLogout} 
            style={{ marginBottom: "20px", background: "red", color: "white", padding: "8px 12px", border: "none", borderRadius: "6px", cursor: "pointer" }}
          >
            🚪 Chiqish
          </button>
          <AddUser />
          <Users />
          <Transfer />
        </>
      )}
    </div>
  );
}
