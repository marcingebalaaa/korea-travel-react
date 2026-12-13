import { useState } from 'react'

export default function Header({ navItems, isDarkMode, onToggleDarkMode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  function handleToggleMenu() {
    setIsMenuOpen((prev) => !prev)
  }

  function handleCloseMenu() {
    setIsMenuOpen(false)
  }

  return (
    <header>
      <nav className="navbar">
        <div className="logo">KoreaTravel</div>
        <button
          type="button"
          className="hamburger-btn"
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          onClick={handleToggleMenu}
        >
          ☰
        </button>
        <ul className={`nav-links ${isMenuOpen ? 'show-menu' : ''}`.trim()}>
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={item.href} onClick={handleCloseMenu}>
                {item.label}
              </a>
            </li>
          ))}
          <li>
            <button
              type="button"
              className="theme-btn"
              onClick={onToggleDarkMode}
            >
              {isDarkMode ? 'Tryb Jasny' : 'Tryb Ciemny'}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  )
}