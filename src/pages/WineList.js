// src/pages/WineList.js
import React, { useState, useEffect } from 'react';
import WineCard from '../components/wine/WineCard';
import WineFilter from '../components/wine/WineFilter';
import { getAllWines } from '../services/wineAPI'; // Make sure import name matches
import '../styles/WineList.css';

const WineList = () => {
  const [wines, setWines] = useState([]);
  const [filteredWines, setFilteredWines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load wine data from service - FIXED with await
  useEffect(() => {
    const loadWines = async () => {
      try {
        setLoading(true);
        setError(null);
        const allWines = await getAllWines(); // Added await here
        
        console.log('WineList loaded wines:', allWines);
        
        // Ensure we have arrays
        if (Array.isArray(allWines)) {
          setWines(allWines);
          setFilteredWines(allWines);
        } else {
          throw new Error('API did not return an array');
        }
      } catch (error) {
        console.error('Error loading wines:', error);
        setError(error.message);
        setWines([]);
        setFilteredWines([]);
      } finally {
        setLoading(false);
      }
    };

    loadWines();
  }, []);

  const handleFilterChange = (newFilters) => {
    let filtered = [...wines]; // Start with all wines
    
    if (newFilters.type) {
      filtered = filtered.filter(wine => wine.type === newFilters.type);
    }
    
    if (newFilters.region) {
      filtered = filtered.filter(wine => wine.location && wine.location.includes(newFilters.region));
    }
    
    if (newFilters.priceRange) {
      const [min, max] = newFilters.priceRange.split('-').map(Number);
      filtered = filtered.filter(wine => {
        const price = parseFloat(wine.price) || 0;
        return price >= min && price <= max;
      });
    }
    
    setFilteredWines(filtered);
  };

  // Safe rendering - ensure filteredWines is always treated as array
  const safeFilteredWines = Array.isArray(filteredWines) ? filteredWines : [];

  if (loading) {
    return (
      <div className="loading-container">
        <div className="wine-loading">🍷</div>
        <p>Loading our exquisite collection...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Our Wine Collection</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="wine-list-page">
      <div className="page-header">
        <h1>Our Wine Collection</h1>
        <p>Discover exceptional wines from around the world</p>
      </div>

      <WineFilter onFilterChange={handleFilterChange} wines={wines} />
      
      <div className="wine-grid">
        {safeFilteredWines.map(wine => (
          <WineCard key={wine.id} wine={wine} />
        ))}
      </div>

      {safeFilteredWines.length === 0 && !loading && (
        <div className="no-results">
          <h3>No wines found matching your criteria</h3>
          <p>Try adjusting your filters</p>
        </div>
      )}
    </div>
  );
};

export default WineList;