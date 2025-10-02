import React, { useState } from "react";
import Users from "./components/User";
import Transfer from "./components/Transfer";
import AuthPage from "./components/AuthPage";
import Header from "./components/header/Header.jsx";
// import Footer from "./components/footer/Footer";
import "./index.css";

export default function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div className="app">
      {!isAuth ? (
        <div className="card">
          <AuthPage onAuthSuccess={() => setIsAuth(true)} />
        </div>
      ) : (
        <>
        <Header/>
          <Header
            onLogout={() => {
              localStorage.removeItem("token");
              setIsAuth(false);
            }}
          />
          <div className="card">
            <h1 className="title">💳 MyClick</h1>
            <div className="sections">
              <Users />
              <Transfer />
            </div>
          </div>
          {/* <Footer /> */}
        </>
      )}
    </div>
  );
}
