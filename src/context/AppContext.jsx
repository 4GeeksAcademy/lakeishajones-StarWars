import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [people, setPeople] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Example favorite helpers
  const addToFavorites = (item) => setFavorites(prev => [...prev, item]);
  const removeFromFavorites = (item) =>
    setFavorites(prev => prev.filter(f => f.uid !== item.uid || f.type !== item.type));
  const isFavorite = (item) =>
    favorites.some(f => f.uid === item.uid && f.type === item.type);

  return (
    <AppContext.Provider value={{
      people, setPeople,
      vehicles, setVehicles,
      planets, setPlanets,
      favorites, addToFavorites, removeFromFavorites, isFavorite,
      loading, setLoading,
      error, setError
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
};