import React, { useState } from "react";
import Users from "./components/User";
import Transfer from "./components/Transfer";
import AuthPage from "./components/AuthPage";
import Header from "./components/header/Header";
import "./components/footer/Footer.jsx"
import "./index.css";

export default function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div className="app">
      <Header/> 
      <div className="card">
        {!isAuth ? (
          <AuthPage onAuthSuccess={() => setIsAuth(true)} />
        ) : (
          <>
            <h1 className="title">💳 MyClick</h1>
            <div className="sections">
              <Users />
              <Transfer />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
