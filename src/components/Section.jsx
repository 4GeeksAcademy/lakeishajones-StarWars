import React from 'react';
import Card from './Card';

const Section = ({ title, items, type, onDetailsClick }) => {
  if (!items.length) return null;

  return (
    <div className="mb-5">
      <h2 className="mb-4 text-warning">{title}</h2>
      <div className="row">
        {items.map(item => (
          <Card 
            key={`${type}-${item.uid}`} 
            item={item} 
            type={type} 
            onDetailsClick={onDetailsClick}
          />
        ))}
      </div>
    </div>
  );
};

export default Section;