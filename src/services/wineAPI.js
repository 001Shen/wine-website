// src/services/wineAPI.js

const API_BASE_URL = 'https://api.sampleapis.com/wines';
const WINES_PER_TYPE = 15; // Limit to 15 wines per type

// Get all wines by making multiple API calls with limit
export const getAllWines = async () => {
  try {
    console.log('Fetching wines from SampleAPIs (limited to 15 per type)...');
    
    // Define all endpoints
    const endpoints = [
      'reds',
      'whites', 
      'sparkling',
      'rose',
      'dessert',
      'port'
    ];

    // Make all API calls in parallel
    const promises = endpoints.map(endpoint =>
      fetch(`${API_BASE_URL}/${endpoint}`)
        .then(res => {
          if (!res.ok) throw new Error(`Failed to fetch ${endpoint}: ${res.status}`);
          return res.json();
        })
        .then(wines => {
          // Limit to first 15 wines
          if (Array.isArray(wines)) {
            return wines.slice(0, WINES_PER_TYPE);
          }
          return [];
        })
        .catch(error => {
          console.warn(`Error fetching ${endpoint}:`, error);
          return []; // Return empty array if one endpoint fails
        })
    );

    // Wait for all requests to complete
    const results = await Promise.all(promises);
    
    // Check if we got any valid data
    const validResults = results.filter(result => Array.isArray(result));
    
    if (validResults.length === 0) {
      throw new Error('All API endpoints failed');
    }
    
    // Flatten all arrays and add type property to each wine
    const allWines = validResults.flatMap((wines, index) => {
      if (!Array.isArray(wines)) return [];
      return wines.map(wine => ({
        ...wine,
        type: getTypeFromEndpoint(endpoints[index])
      }));
    });

    console.log(`Successfully loaded ${allWines.length} wines from API (${WINES_PER_TYPE} per type)`);
    return allWines;

  } catch (error) {
    console.error('Error fetching wines from API:', error);
    throw new Error(`Failed to load wines: ${error.message}`);
  }
};

// Get wines by specific type with limit
export const getWinesByType = async (type) => {
  try {
    const endpoint = getEndpointFromType(type);
    const response = await fetch(`${API_BASE_URL}/${endpoint}`);
    
    if (!response.ok) {
      throw new Error(`API error: ${response.status}`);
    }
    
    const wines = await response.json();
    // Add type property to each wine and limit to 15
    const limitedWines = Array.isArray(wines) ? wines.slice(0, WINES_PER_TYPE) : [];
    return limitedWines.map(wine => ({ ...wine, type }));
  } catch (error) {
    console.error(`Error fetching ${type} wines:`, error);
    throw error;
  }
};

// Get a specific wine by ID
export const getWineById = async (type, id) => {
  try {
    console.log(`Fetching wine with type: ${type} and ID: ${id}`);
    const winesOfType = await getWinesByType(type);
    const wine = winesOfType.find(w => w.id === parseInt(id));
    if (!wine) {
      throw new Error(`Wine with type ${type} and ID ${id} not found.`);
    }
    return wine;
  } catch (error) {
    console.error(`Error fetching wine ${id} of type ${type}:`, error);
    throw error;
  }
};

// Helper function to convert endpoint to wine type
const getTypeFromEndpoint = (endpoint) => {
  const typeMap = {
    'reds': 'Red',
    'whites': 'White', 
    'sparkling': 'Sparkling',
    'rose': 'Rosé',
    'dessert': 'Dessert',
    'port': 'Port'
  };
  return typeMap[endpoint] || endpoint;
};

// Helper function to convert type to endpoint
const getEndpointFromType = (type) => {
  const endpointMap = {
    'Red': 'reds',
    'White': 'whites',
    'Sparkling': 'sparkling', 
    'Rosé': 'rose',
    'Dessert': 'dessert',
    'Port': 'port'
  };
  return endpointMap[type] || type.toLowerCase();
};