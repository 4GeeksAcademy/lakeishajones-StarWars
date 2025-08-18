import React from 'react';
import { Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';
import StarWarsImage from './StarWarsImage';

const Card = ({ item, type, onDetailsClick }) => {
  const { addToFavorites, removeFromFavorites, isFavorite } = useApp();
  const isItemFavorite = isFavorite({ ...item, type });

  const handleFavoriteClick = (e) => {
    e.stopPropagation();
    const favoriteItem = { ...item, type };
    
    if (isItemFavorite) {
      removeFromFavorites(favoriteItem);
    } else {
      addToFavorites(favoriteItem);
    }
  };

  return (
    <div className="col-4">
      <div className="card">
        <StarWarsImage 
          type={type}
          uid={item.uid}
          name={item.name}
          className="card-img-top"
        />
        
        <div className="card-body">
          <h5 className="card-title">{item.name}</h5>
          <div className="card-actions">
            <button 
              className="btn btn-outline-primary"
              onClick={() => onDetailsClick(item, type)}
            >
              Learn More!
            </button>
            <button 
              className={`btn ${isItemFavorite ? 'btn-danger' : 'btn-outline-danger'}`}
              onClick={handleFavoriteClick}
            >
              {isItemFavorite ? <Heart fill="currentColor" size={16} /> : <Heart size={16} />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Card;
