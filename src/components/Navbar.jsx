import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function Navbar({ darkMode, toggleDark }) {
  const location = useLocation();

  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-brand">
          <span className="brand-icon">✦</span>
          <span className="brand-text">BlogSphere</span>
        </Link>

        <nav className="navbar-right">
          {location.pathname !== '/' && (
            <Link to="/" className="nav-back-btn">
              ← All Posts
            </Link>
          )}
          <button
            className="theme-toggle"
            onClick={toggleDark}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Light mode' : 'Dark mode'}
          >
            {darkMode ? '☀︎' : '☽'}
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
