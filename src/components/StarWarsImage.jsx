import React, { useState } from 'react';
import { User, Zap, Globe } from 'lucide-react';

const StarWarsImage = ({ type, uid, name, className, style }) => {
  const [imageError, setImageError] = useState(false);
  const [imageLoading, setImageLoading] = useState(true);

  // Only use GitHub image source
  const imageSources = [
    `https://github.com/breatheco-de/swapi-images/blob/master/public/images/${type}/${uid}.jpg?raw=true`,
  ];

  const [currentSourceIndex, setCurrentSourceIndex] = useState(0);

  const handleImageError = () => {
    if (currentSourceIndex < imageSources.length - 1) {
      // Try next image source
      setCurrentSourceIndex(currentSourceIndex + 1);
    } else {
      // All sources failed, show placeholder
      setImageError(true);
      setImageLoading(false);
    }
  };

  const handleImageLoad = () => {
    setImageLoading(false);
    setImageError(false);
  };

  const getPlaceholderIcon = () => {
    switch (type) {
      case 'people':
        return <User size={48} />;
      case 'vehicles':
        return <Zap size={48} />;
      case 'planets':
        return <Globe size={48} />;
      default:
        return <User size={48} />;
    }
  };

  const getPlaceholderText = () => {
    switch (type) {
      case 'people':
        return 'Character';
      case 'vehicles':
        return 'Vehicle';
      case 'planets':
        return 'Planet';
      default:
        return 'Star Wars';
    }
  };

  if (imageError) {
    return (
      <div 
        className="image-placeholder"
        style={{ ...style, height: '250px', width: '100%' }}
      >
        <div className="image-placeholder-icon">
          {getPlaceholderIcon()}
        </div>
        <div className="image-placeholder-text">
          {getPlaceholderText()}
        </div>
        <div style={{ fontSize: '12px', marginTop: '5px', opacity: 0.7 }}>
          {name}
        </div>
      </div>
    );
  }

  return (
    <div className="card-image-container">
      {imageLoading && (
        <div className="image-placeholder image-loading">
          <div className="spinner" style={{ width: '30px', height: '30px' }}></div>
        </div>
      )}
      
      <img 
        src={imageSources[currentSourceIndex]}
        className={className || "card-img-top"}
        alt={name || "Star Wars"}
        style={{ 
          ...style,
          height: '250px', 
          objectFit: 'cover',
          width: '100%',
          display: imageLoading ? 'none' : 'block'
        }}
        onError={handleImageError}
        onLoad={handleImageLoad}
      />
    </div>
  );
};

export default StarWarsImage;