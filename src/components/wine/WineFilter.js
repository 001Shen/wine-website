// src/components/wine/WineFilter.js
import React from 'react';
import 'styles/WineFilter.css';

const WineFilter = ({ onFilterChange, filters = { type: '' } }) => {
  const wineTypes = ['Red', 'White', 'Sparkling', 'Rosé', 'Dessert', 'Port'];

  const handleTypeChange = (e) => {
    const newFilters = {
      type: e.target.value
    };
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    onFilterChange({ type: '' });
  };

  return (
    <div className="wine-filter">
      <div className="filter-group">
        <label>Wine Type</label>
        <select 
          value={filters.type} 
          onChange={handleTypeChange}
        >
          <option value="">All Wines</option>
          {wineTypes.map(type => (
            <option key={type} value={type}>{type}</option>
          ))}
        </select>
      </div>

      <button className="clear-filters" onClick={clearFilters}>
        Clear Filter
      </button>
    </div>
  );
};

export default WineFilter;