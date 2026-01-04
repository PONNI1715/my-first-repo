import "./header.css";

const Header = () => {
  return (
    <header className="header">
      <div className="header-left">
        <span className="logo">Securin</span>
      </div>

      <div className="header-center">
        <input
          className="search-input"
          placeholder="Search here..."
          aria-label="Search"
        />
      </div>

      <div className="header-right">
        <button aria-label="Keyboard shortcuts">⌘</button>
        <button aria-label="Notifications">🔔</button>
        <button aria-label="Settings">⚙️</button>
        <div className="avatar" />
      </div>
    </header>
  );
};

export default Header;
