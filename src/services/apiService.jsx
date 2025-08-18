// API service functions
const API_BASE = 'https://www.swapi.tech/api';

export const fetchData = async (endpoint) => {
  try {
    const response = await fetch(`${API_BASE}/${endpoint}`);
    if (!response.ok) throw new Error(`Failed to fetch ${endpoint}`);
    const data = await response.json();
    return data.results || [];
  } catch (error) {
    console.error(`Error fetching ${endpoint}:`, error);
    return [];
  }
};

export const fetchDetails = async (type, uid) => {
  try {
    const response = await fetch(`${API_BASE}/${type}/${uid}`);
    if (!response.ok) throw new Error(`Failed to fetch ${type} details`);
    const data = await response.json();
    return data.result;
  } catch (error) {
    console.error(`Error fetching ${type} details:`, error);
    return null;
  }
};

// Get image URL helper
export const getImageUrl = (type, uid) => {
  const baseUrl = 'https://starwars-visualguide.com/assets/img';
  
  // For vehicles, try multiple image sources
  if (type === 'vehicles') {
    return `${baseUrl}/vehicles/${uid}.jpg`;
  }
  
  // For people/characters
  if (type === 'people') {
    return `${baseUrl}/characters/${uid}.jpg`;
  }
  
  // For planets
  if (type === 'planets') {
    return `${baseUrl}/planets/${uid}.jpg`;
  }
  
  // Default fallback - return null to trigger placeholder
  return null;
};