import React, { useState } from "react";
import Login from "./Login";
import AddUser from "./AddUsers";

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState("login"); // "login" yoki "register"

    return (
    <div className="auth-card">
      <h2 className="auth-title">💳 MyClick</h2>

      {mode === "login" ? (
        <>
          <Login onLogin={onAuthSuccess} />
          <p className="auth-text">
            Akkaunt yo‘qmi?{" "}
            <button
              onClick={() => setMode("register")}
              className="auth-link"
            >
              Ro‘yxatdan o‘tish
            </button>
          </p>
        </>
      ) : (
        <>
          <AddUser />
          <p className="auth-text">
            Allaqachon akkauntingiz bormi?{" "}
            <button
              onClick={() => setMode("login")}
              className="auth-link"
            >
              Tizimga kirish
            </button>
          </p>
        </>
      )}
    </div>
  );

}
