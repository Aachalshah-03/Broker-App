function Header({ onAddFlat }) {
  return (
    <header className="site-header">
      <div className="brand">
        <span className="brand-mark">B</span>
        <span>Broker App</span>
      </div>
      <button className="secondary-btn" onClick={onAddFlat} type="button">
        Add Your Flat
      </button>
    </header>
  );
}

export default Header;
