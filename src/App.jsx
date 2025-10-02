import { useState } from "react";
import Users from "./components/User";
import Transfer from "./components/Transfer";
import AuthPage from "./components/AuthPage";
import Header from "./components/header/Header";
import "./index.css";

export default function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div className="app">
      <Header />
      <main className="main">
        {!isAuth ? (
          <AuthPage onAuthSuccess={() => setIsAuth(true)} />
        ) : (
          <div className="card">
            <h1 className="title">💳 MyClick</h1>
            <div className="sections">
              <Users />
              <Transfer />
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
