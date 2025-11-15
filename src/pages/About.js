import React from 'react';
import '../styles/About.css';
import '../styles/PageTransition.css';

const About = () => {
  return (
  <div className="about-page page-transition">
      <div className="about-hero">
        <div className="about-purpose">
          <h1 className="about-purpose-title">Purpose</h1>
          <p className="about-purpose-desc">
            Our mission is to educate and inspire by sharing the rich history, culture, and craftsmanship of wine. We aim to make knowledge accessible to everyone, encouraging curiosity, understanding, and appreciation for the stories behind every bottle.
          </p>
        </div>
      </div>

      <section className="about-content">
        <div className="team-section">
          <h2>Famous Figures in the World of Wine</h2>
          <div className="team-grid">
            <div className="team-card">
              <div className="member-photo">
                <img src={require('../assets/images/Robert Parker.png')} alt="Robert Parker" className="member-img" />
              </div>
              <h3>Robert Parker</h3>
              <p className="member-role">Wine Advocate, critic</p>
            </div>
            <div className="team-card">
              <div className="member-photo">
                <img src={require('../assets/images/Jancis Robinson.png')} alt="Jancis Robinson" className="member-img" />
              </div>
              <h3>Jancis Robinson</h3>
              <p className="member-role">Wine writer, Master of Wine</p>
            </div>
            <div className="team-card">
              <div className="member-photo">
                <img src={require('../assets/images/Hugh Johnson.png')} alt="Hugh Johnson" className="member-img" />
              </div>
              <h3>Hugh Johnson</h3>
              <p className="member-role">Author, “The World Atlas of Wine”</p>
            </div>
          </div>
        </div>

        <div className="values">
          <h2>Quality, Authenticity, and Education</h2>
          <div className="values-grid">
            <div className="value-item">
              <h3>Quality</h3>
              <p>Highlighting wines celebrated for heritage and craftsmanship.</p>
            </div>
            <div className="value-item">
              <h3>Authenticity</h3>
              <p>We value the stories behind the bottle, not just the label.</p>
            </div>
            <div className="value-item">
              <h3>Education</h3>
              <p>Our goal is to demystify wine and make its history accessible to all.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;