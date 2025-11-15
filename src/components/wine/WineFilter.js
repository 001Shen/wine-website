// src/components/wine/WineFilter.js - SIMPLE VERSION
import React from 'react';
import '../../styles/WineFilter.css';

const WineFilter = ({ onFilterChange, filters = { type: '' } }) => {
  const wineTypes = ['Red', 'White', 'Sparkling', 'Rosé', 'Dessert', 'Port'];

  const handleTypeChange = (e) => {
    const selectedType = e.target.value;
    console.log('Selected wine type:', selectedType);
    onFilterChange({ type: selectedType });
  };

  const clearFilter = () => {
    console.log('Clearing filter');
    onFilterChange({ type: '' });
  };

  return (
    <div className="wine-filter">
      <div className="filter-group">
        <label>Filter by Wine Type:</label>
        <select 
          value={filters.type} 
          onChange={handleTypeChange}
          className="filter-select"
        >
          <option value="">All Wines</option>
          {wineTypes.map(type => (
            <option key={type} value={type}>
              {type}
            </option>
          ))}
        </select>
      </div>

      {filters.type && (
        <button className="clear-filters" onClick={clearFilter}>
          <span>✕</span> Clear Filter
        </button>
      )}
    </div>
  );
};

export default WineFilter;