// src/pages/Home.js - Replace the entire file with:
import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>A Journey Through 8,000 Years of Winemaking</h1>
          <p>Discover the rich history and artistry behind every bottle</p>
          <Link to="/wines" className="cta-button">Explore Our Collection</Link>
        </div>
        <div className="hero-image">
          <div className="wine-glass"></div>
        </div>
      </section>
    </div>
  );
};

export default Home;