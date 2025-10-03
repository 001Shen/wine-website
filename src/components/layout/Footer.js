import React from 'react';
import 'styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-bottom" style={{ color: '#F5F1E8' }}>
        <div className="footer-emoji">🍷</div>
        <div className="footer-title">Vintage Cellar <span></span></div>
        <div className="footer-tagline">
          Savor the journey. Share the story. Discover your next favorite wine.
        </div>
        <hr className="footer-divider" />
        <div className="footer-copyright">
          &copy; Vintage Cellar. Crafted with passion.
        </div>
      </div>
    </footer>
  );
};

export default Footer;