import React, { useState, useContext } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { authContext } from '../context/authContext.js';
import '../../styles/Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { isAdmin, logout } = useContext(authContext);

  // Hide header on landing page
  if (location && location.pathname === '/') return null;

  const navItems = [
    { path: '/home', label: 'Home' },
    { path: '/wines', label: 'Discover Wines' },
    { path: '/learn', label: 'Learn' },
    { path: '/about', label: 'About' },
    { path: '/events', label: 'Events' },
    { path: '/contact', label: 'Contact Us' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const handleBackToLanding = () => {
    navigate('/');
    setIsMenuOpen(false);
  };

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo section */}
        <div className="logo-section">
          <Link to="/home" className="logo">
            <span className="logo-icon">🍷</span>
            <span className="logo-text">Vintage Cellar</span>
          </Link>
        </div>

        {/* Navigation section */}
        <div className={`nav-section ${isMenuOpen ? 'nav-open' : ''}`}>
          <nav className="nav">
            {navItems.map(item => (
              <Link
                key={item.path}
                to={item.path}
                className={`nav-link ${location.pathname === item.path ? 'active' : ''}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Admin/Back button section */}
        <div className={`admin-section ${isMenuOpen ? 'admin-open' : ''}`}>
          {isAdmin ? (
            <div className="admin-indicator">
              <span className="admin-badge">Admin</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          ) : location.pathname === '/home' ? (
            <div className="back-indicator">
              <button onClick={handleBackToLanding} className="back-btn">
                ← Back to Landing
              </button>
            </div>
          ) : null}
        </div>

        {/* Mobile menu toggle */}
        <button 
          className="menu-toggle"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </header>
  );
};

export default Header;