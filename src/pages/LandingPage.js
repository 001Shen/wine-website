// src/pages/LandingPage.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/LandingPage.css';

const LandingPage = () => {
  const navigate = useNavigate();

  const handleVisitClick = () => {
    navigate('/home'); 
  };

  const handleAdminClick = () => {
    navigate('/login');
  };

  return (
    <div className="landing-page">
      <div className="landing-container">
        <div className="landing-content">
          {/* Main Title */}
          <h1 className="landing-title">
            Vintage Cellar
          </h1>
          
          {/* Subtitle */}
          <p className="landing-subtitle">
            Discover the world of fine wines and exceptional experiences
          </p>

          {/* Buttons Container */}
          <div className="landing-buttons">
            <button 
              className="landing-btn visit-btn"
              onClick={handleVisitClick}
            >
              I want to Visit
            </button>
            
            <button 
              className="landing-btn admin-btn"
              onClick={handleAdminClick}
            >
              I am the Admin
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;