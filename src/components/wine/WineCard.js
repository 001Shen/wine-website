import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/WineCard.css'; // ✅ also fixed import path (you’re inside /wine)

const WineCard = ({ wine }) => {
  return (
    <div className="wine-card">
      <div className="wine-image">
        {wine.image ? (
          <img src={wine.image} alt={`${wine.winery} ${wine.wine}`} className="wine-img" />
        ) : (
          <div className="image-placeholder">
            <span className="wine-emoji">🍷</span>
          </div>
        )}
      </div>
      <div className="wine-info" style={{ padding: '1.5rem 1.5rem 1rem 1.5rem' }}>
        <h3 className="wine-name" style={{ marginBottom: '0.7rem' }}>{wine.winery} - {wine.wine}</h3>
        <p className="wine-details" style={{ marginBottom: '0.7rem', display: 'flex', gap: '0.5rem' }}>
          <span>{wine.type}</span>
          <span style={{ margin: '0 0.5rem' }}>•</span>
          <span>{wine.location}</span>
        </p>
        <p className="wine-description" style={{ marginTop: '1rem', marginBottom: '1.2rem', lineHeight: '1.6' }}>{wine.description}</p>
        <div className="wine-footer" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <Link to={`/wines/${wine.type}/${wine.id}`} className="view-details-btn">
            View Details
          </Link>
          <div className="wine-rating wine-rating-inline">
            <span className="rating-star">⭐</span>
            {wine.rating?.average
              ? `${wine.rating.average} (${wine.rating.reviews})`
              : 'No rating'}
          </div>
        </div>
      </div>
    </div>
  );
};

export default WineCard;
