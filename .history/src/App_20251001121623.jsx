import React, { useState } from "react";
import Users from "./components/User";
import Transfer from "./components/Transfer";
import AuthPage from "./components/AuthPage";
  
export default function App() {
  const [isAuth, setIsAuth] = useState(!!localStorage.getItem("token"));

  return (
    <div style={{ maxWidth: "600px", margin: "0 auto" }}>
      {!isAuth ? (
        <AuthPage onAuthSuccess={() => setIsAuth(true)} />
      ) : (
        <>
          <h1>💳 MyClick</h1>
          <Users />
          <Transfer />
        </>
      )}
    </div>
  );
}
