import React from "react";

export default function Header({ onLogout }) {
  return (
    <header className="header">
      <div className="header-left">
        <h1 className="header-logo">💳 MyClick</h1>
      </div>
      <div className="header-right">
        <nav className="header-nav">
          <a href="#">Users</a>
          <a href="#">Transfer</a>
        </nav>
        <button className="header-logout" onClick={onLogout}>
          🚪 Chiqish
        </button>
      </div>
    </header>
  );
}
