// src/pages/WineList.js - SIMPLE VERSION
import React, { useState, useEffect } from 'react';
import WineCard from '../components/wine/WineCard';
import WineFilter from '../components/wine/WineFilter';
import { getAllWines } from '../services/wineAPI';
import '../styles/WineList.css';
import '../styles/PageTransition.css';

const WineList = () => {
  const [wines, setWines] = useState([]);
  const [filteredWines, setFilteredWines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ type: '' });

  // Load all wines
  useEffect(() => {
    const loadWines = async () => {
      try {
        setLoading(true);
        const allWines = await getAllWines();
        setWines(allWines);
        setFilteredWines(allWines);
      } catch (err) {
        setError(err.message);
        setWines([]);
        setFilteredWines([]);
      } finally {
        setLoading(false);
      }
    };

    loadWines();
  }, []);

  // filter logic
  useEffect(() => {
    if (filters.type) {
      // Filter wines by type
      const filtered = wines.filter(wine => wine.type === filters.type);
      setFilteredWines(filtered);
    } else {
      // Show all wines
      setFilteredWines(wines);
    }
  }, [filters, wines]);

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  // key generation
  const generateWineKey = (wine, index) => {
    return `wine-${wine.id}-${wine.type}-${index}`;
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="wine-loading">🍷</div>
        <p>Loading wines...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Our Wine Collection</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Try Again</button>
      </div>
    );
  }

  return (
    <div className="wine-list-page page-transition">
      <div className="page-header">
        <h1>Our Wine Collection</h1>
      </div>

      {/* Filter */}
      <WineFilter 
        onFilterChange={handleFilterChange} 
        filters={filters} 
      />

      {/* Wine Grid */}
      <div className="wine-grid">
        {filteredWines.map((wine, index) => (
          <WineCard 
            key={generateWineKey(wine, index)} 
            wine={wine} 
          />
        ))}
      </div>

      {filteredWines.length === 0 && !loading && (
        <div className="no-results">
          <h3>No wines found</h3>
          <p>Try selecting a different wine type</p>
        </div>
      )}
    </div>
  );
};

export default WineList;