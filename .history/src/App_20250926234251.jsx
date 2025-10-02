import React from "react";
import Users from "./components/User.jsx";
import AddUser from "./components/AddUser.jsx";
import Transfer from "./components/Transfer";

export default function App() {
  return (
    <div style={{ maxWidth: "600px", margin: "0 auto", fontFamily: "sans-serif" }}>
      <h1>💳 MyClick</h1>
      <AddUser />
      <Users />
      <Transfer />
    </div>
  );
}
