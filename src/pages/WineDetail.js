// src/pages/WineDetail.js
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getWineById } from '../services/wineAPI'; // Fixed import name
import '../styles/WineDetail.css';

const WineDetail = () => {
  const { type, id } = useParams();
  const [wine, setWine] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load wine data from API
  useEffect(() => {
    const loadWine = async () => {
      try {
        setLoading(true);
        setError(null);
        const wineData = await getWineById(type, id);
        setWine(wineData);
      } catch (err) {
        console.error('Error loading wine:', err);
        setError(err.message);
        setWine(null);
      } finally {
        setLoading(false);
      }
    };

    if (type && id) {
      loadWine();
    }
  }, [type, id]);

  if (loading) {
    return (
      <div className="wine-detail">
        <Link to="/wines" className="back-link">← Back to Wines</Link>
        <div className="wine-loading">
          <h1>Loading Wine Details...</h1>
          <div style={{ fontSize: '3rem' }}>🍷</div>
          <p>Fetching data from API...</p>
        </div>
      </div>
    );
  }

  if (error || !wine) {
    return (
      <div className="wine-detail">
        <Link to="/wines" className="back-link">← Back to Wines</Link>
        <div className="wine-not-found">
          <h1>Wine Not Found</h1>
          <p>{error || 'The wine you\'re looking for doesn\'t exist.'}</p>
          <Link to="/wines" className="cta-button">Back to Wine List</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="wine-detail">
      <Link to="/wines" className="back-link">← Back to Wines</Link>
      <div className="wine-detail-content">
        <div className="wine-detail-header">
          <div className="wine-detail-image">
            <img 
              src={wine.image} 
              alt={`${wine.winery} ${wine.wine}`}
              className="wine-detail-img"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.nextSibling.style.display = 'flex';
              }}
            />
            <div className="image-placeholder" style={{ display: 'none' }}>
              <span className="wine-emoji">🍷</span>
            </div>
          </div>
          <div className="wine-detail-info">
            <h1 className="wine-detail-name" style={{ marginBottom: '0.7rem' }}>{wine.winery}</h1>
            <h2 className="wine-detail-title" style={{ marginBottom: '0.7rem' }}>{wine.wine}</h2>
            <div className="wine-meta" style={{ display: 'flex', gap: '0.7rem', marginBottom: '1.2rem' }}>
              <span className="wine-type">{wine.type}</span>
              <span style={{ margin: '0 0.5rem' }}>•</span>
              <span className="wine-location">{wine.location}</span>
            </div>
          </div>
        </div>
        <div className="wine-detail-body">
          {wine.description && (
            <div className="wine-description-section">
              <h3>Description</h3>
              <p>{wine.description}</p>
            </div>
          )}
          {wine.prestige && (
            <div className="wine-prestige-section">
              <h3>Prestige</h3>
              <p>{wine.prestige}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WineDetail;