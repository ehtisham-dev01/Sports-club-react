import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/services', label: 'Services' },
    { path: '/dashboard', label: 'Dashboard' },
    { path: '/contact', label: 'Contact' },
    { path: '/cart', label: '🛒 Cart' },
    { path: '/register', label: 'Register' },
  ]

  return (
    <nav>
      <Link to="/">
        <span>⚽ Sports Club</span>
      </Link>
      <button className="menu-toggle" onClick={() => setMenuOpen(prev => !prev)}>
        {menuOpen ? '✕' : '☰'}
      </button>
      <ul className={menuOpen ? 'open' : ''}>
        {navLinks.map(link => (
          <li key={link.path}>
            <Link
              to={link.path}
              className={location.pathname === link.path ? 'nav-active' : ''}
              onClick={() => setMenuOpen(false)}
            >
              {link.label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to="/login"
            className="link-button"
            onClick={() => setMenuOpen(false)}
          >
            Login
          </Link>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar

