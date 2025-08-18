import React from 'react';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import Section from './Section';

const FavoritesView = ({ onDetailsClick }) => {
  const { favorites } = useApp();

  if (favorites.length === 0) {
    return (
      <div className="empty-state">
        <Heart size={64} />
        <h3 className="text-light">No favorites yet!</h3>
        <p className="text-muted">Start exploring and add some items to your favorites list.</p>
      </div>
    );
  }

  const groupedFavorites = {
    people: favorites.filter(item => item.type === 'people'),
    vehicles: favorites.filter(item => item.type === 'vehicles'),
    planets: favorites.filter(item => item.type === 'planets')
  };

  return (
    <div>
      <h1 className="text-warning mb-4">Your Favorites</h1>
      
      {groupedFavorites.people.length > 0 && (
        <Section 
          title="Favorite Characters" 
          items={groupedFavorites.people} 
          type="people" 
          onDetailsClick={onDetailsClick}
        />
      )}
      
      {groupedFavorites.vehicles.length > 0 && (
        <Section 
          title="Favorite Vehicles" 
          items={groupedFavorites.vehicles} 
          type="vehicles" 
          onDetailsClick={onDetailsClick}
        />
      )}
      
      {groupedFavorites.planets.length > 0 && (
        <Section 
          title="Favorite Planets" 
          items={groupedFavorites.planets} 
          type="planets" 
          onDetailsClick={onDetailsClick}
        />
      )}
    </div>
  );
};

export default FavoritesView;