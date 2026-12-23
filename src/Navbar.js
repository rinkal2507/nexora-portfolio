
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
  const [loginOpen, setLoginOpen] = useState(false);

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('nexora-theme') || 'light';
  });

  // Apply theme globally
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('nexora-theme', theme);
  }, [theme]);

  // Change theme
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const closeMenu = () => {
    setMenuOpen(false);
    setLoginOpen(false);
  };

  return (
    <nav className="site-navbar">

      {/* BRAND */}
      <Link to="/" className="site-nav-brand" onClick={closeMenu}>
        <span className="site-brand-icon">N</span>
        <span className="site-brand-name">
          Nexora<span></span>
        </span>
      </Link>

      {/* NAVIGATION LINKS */}
      <div className={`site-nav-links ${menuOpen ? 'active' : ''}`}>

        <Link to="/" onClick={closeMenu}>Home</Link>

        <Link to="/portfolio" onClick={closeMenu}>
          Portfolio
        </Link>

        <Link to="/portfolio" onClick={closeMenu}>
          Businesses
        </Link>

        <Link to="/#about" onClick={closeMenu}>About</Link>

        <Link to="/#contact" onClick={closeMenu}>Contact</Link>

      </div>

      {/* RIGHT SIDE */}
      <div className="site-nav-right">

        {/* THEME TOGGLE */}
        <button
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label="Toggle dark and light mode"
          title="Change theme"
        >
          {theme === 'light' ? '🌙' : '☀️'}
        </button>

        {/* LOGIN DROPDOWN */}
        <div className="login-dropdown">

          <button
            className="site-login-button"
            onClick={() => setLoginOpen(!loginOpen)}
            aria-expanded={loginOpen}
          >
            Login <span>⌄</span>
          </button>

          {loginOpen && (
            <div className="login-dropdown-menu">

              <Link to="/login" onClick={closeMenu}>
                <span>👤</span> User Login
              </Link>

              <Link to="/admin-login" onClick={closeMenu}>
                <span>🔐</span> Admin Login
              </Link>

            </div>
          )}

        </div>

        {/* CTA BUTTON */}
        <Link to="/#contact" className="site-nav-button">
          Let's Talk ↗
        </Link>

        {/* MOBILE MENU */}
        <button
          className="site-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

      </div>

    </nav>
  );
}
