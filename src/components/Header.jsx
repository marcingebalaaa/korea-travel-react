export default function Header({ navItems }) {
  return (
    <header>
      <nav className="navbar">
        <div className="logo">KoreaTravel</div>
        <button type="button" className="hamburger-btn" aria-label="Menu">
          ☰
        </button>
        <ul className="nav-links">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
          <li>
            <button type="button" className="theme-btn">
              Tryb Ciemny
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}