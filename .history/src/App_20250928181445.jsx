import React from "react";
import Users from "./components/User";
import AddUser from "./components/AddUsers";
import Transfer from "./components/Transfer";
import Login from "./components/Login";

export default function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>💳 MyClick</h1>
      <Login onLogin={() => alert("Siz tizimga kirdingiz!")} />
      <AddUser />
      <Users />
      <Transfer />
    </div>
  );
}
