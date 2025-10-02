import React, { useState } from "react";
import Login from "./Login";
import AddUser from "./AddUsers";

export default function AuthPage({ onAuthSuccess }) {
  const [mode, setMode] = useState("login"); // "login" yoki "register"

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", textAlign: "center" }}>
      <h2>💳 MyClick</h2>

      {mode === "login" ? (
        <>
          <Login onLogin={onAuthSuccess} />
          <p>
            Akkaunt yo‘qmi?{" "}
            <button onClick={() => setMode("register")}>
              Ro‘yxatdan o‘tish
            </button>
          </p>
        </>
      ) : (
        <>
          <AddUser />
          <p>
            Allaqachon akkauntingiz bormi?{" "}
            <button onClick={() => setMode("login")}>
              Tizimga kirish
            </button>
          </p>
        </>
      )}
    </div>
  );
}
