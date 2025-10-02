import React, { useState } from "react";
import Users from "./components/User";
import Transfer from "./components/Transfer";
import AuthPage from "./components/AuthPage";
import "./index.css";

export default function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div className="app">
      <div className="container">
        {!isAuth ? (
          <AuthPage onAuthSuccess={() => setIsAuth(true)} />
        ) : (
          <>
            <h1 className="title">💳 MyClick</h1>
            <Users />
            <Transfer />
          </>
        )}
      </div>
    </div>
  );
}
