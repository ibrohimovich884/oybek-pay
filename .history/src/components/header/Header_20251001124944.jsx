export default function Header({ onLogout }) {
  return (
    <header className="app-header">
      <h1 className="header-logo">💳 MyClick</h1>
      <button className="header-btn" onClick={onLogout}>
        🚪 Chiqish
      </button>
    </header>
  );
}
