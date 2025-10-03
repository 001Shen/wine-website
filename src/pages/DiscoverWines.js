// src/pages/DiscoverWines.js
import React, { useState, useEffect } from 'react';
import { getAllWines } from '../services/wineAPI';
import '../styles/WineList.css';
import WineCard from '../components/wine/WineCard';
import WineFilter from '../components/wine/WineFilter';

const DiscoverWines = () => {
  const [wines, setWines] = useState([]);
  const [filteredWines, setFilteredWines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({ type: '' });

  // Load wines from REAL SampleAPIs
  useEffect(() => {
    const loadWines = async () => {
      try {
        setLoading(true);
        setError(null);
        
        console.log('Starting API call to SampleAPIs...');
        const allWines = await getAllWines();
        
        console.log('API response:', allWines);
        
        // Check if we got a valid array response
        if (allWines && Array.isArray(allWines) && allWines.length > 0) {
          setWines(allWines);
          setFilteredWines(allWines);
        } else {
          // Handle case where API returns non-array or empty data
          console.warn('API returned unexpected data:', allWines);
          throw new Error('API returned invalid data format');
        }
      } catch (err) {
        console.error('API Error in component:', err);
        setError(`API Error: ${err.message}`);
        setWines([]);
        setFilteredWines([]); // Ensure this is always an array
      } finally {
        setLoading(false);
      }
    };

    loadWines();
  }, []);

  // Apply filter - with safe array checking
  useEffect(() => {
    console.log('Current wines:', wines);
    console.log('Current filters:', filters);
    
    // Always ensure filteredWines is an array
    if (!wines || !Array.isArray(wines) || wines.length === 0) {
      setFilteredWines([]);
      return;
    }

    if (filters.type) {
      const result = wines.filter(wine => {
        const matches = wine.type === filters.type;
        console.log(`Wine: ${wine.wine}, Type: ${wine.type}, Filter: ${filters.type}, Matches: ${matches}`);
        return matches;
      });
      setFilteredWines(result);
    } else {
      setFilteredWines(wines);
    }
  }, [filters, wines]);

  const handleFilterChange = (newFilters) => {
    console.log('Filter changed:', newFilters);
    setFilters(newFilters);
  };

  // Retry function for API calls
  const retryLoadWines = async () => {
    setError(null);
    setLoading(true);
    try {
      const allWines = await getAllWines();
      if (allWines && Array.isArray(allWines)) {
        setWines(allWines);
        setFilteredWines(allWines);
      } else {
        throw new Error('API returned invalid data');
      }
    } catch (err) {
      setError(`Retry failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const generateWineKey = (wine, index) => {
    return `${wine.id || 'no-id'}-${wine.type || 'no-type'}-${index}`;
  };

  // Safe rendering - always ensure filteredWines is treated as array
  const safeFilteredWines = Array.isArray(filteredWines) ? filteredWines : [];

  if (loading) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Discover Our Wines</h1>
        <p>Loading wines from SampleAPIs...</p>
        <div style={{ fontSize: '3rem' }}>🍷</div>
        <p><small>Fetching data from https://api.sampleapis.com/wines/</small></p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center' }}>
        <h1>Discover Our Wines</h1>
        <p style={{ color: 'red' }}>Error: {error}</p>
        <button 
          onClick={retryLoadWines} 
          style={{ 
            marginTop: '1rem', 
            padding: '0.5rem 1rem',
            backgroundColor: '#6b0e0e',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer'
          }}
        >
          Retry API Call
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Discover Our Wines</h1>
      <p style={{ color: 'green', fontStyle: 'italic' }}>
        ✅ Data loaded from SampleAPIs (Real API)
      </p>
      
      <WineFilter 
        onFilterChange={handleFilterChange} 
        filters={filters} 
      />

      <div style={{ margin: '1rem 0' }}>
        <p>
          Showing {safeFilteredWines.length} of {wines.length} wines
          {filters.type && ` • Filtered by: ${filters.type}`}
        </p>
      </div>

      {safeFilteredWines.length > 0 ? (
        <div className="wine-list">
          {safeFilteredWines.map((wine, index) => (
            <WineCard 
              key={generateWineKey(wine, index)} 
              wine={wine} 
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '3rem' }}>
          <h3>No wines found</h3>
          <p>Try selecting a different wine type or clear the filter.</p>
          {filters.type && (
            <p>Current filter: {filters.type}</p>
          )}
        </div>
      )}
    </div>
  );
};

export default DiscoverWines;