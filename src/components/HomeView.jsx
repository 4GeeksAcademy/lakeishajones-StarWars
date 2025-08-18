import React from 'react';
import { useApp } from '../context/AppContext';
import Section from './Section';

const HomeView = ({ onDetailsClick, searchTerm }) => {
  const { people, vehicles, planets, loading, error } = useApp();

  const filterItems = (items) => {
    if (!searchTerm) return items;
    return items.filter(item => 
      item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p className="text-light">Loading the galaxy far, far away...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="alert alert-danger" role="alert">
        <h4 className="alert-heading">Houston, we have a problem!</h4>
        <p>{error}</p>
      </div>
    );
  }

  return (
    <div>
      <Section 
        title="Characters" 
        items={filterItems(people)} 
        type="people" 
        onDetailsClick={onDetailsClick}
      />
      <Section 
        title="Vehicles" 
        items={filterItems(vehicles)} 
        type="vehicles" 
        onDetailsClick={onDetailsClick}
      />
      <Section 
        title="Planets" 
        items={filterItems(planets)} 
        type="planets" 
        onDetailsClick={onDetailsClick}
      />
    </div>
  );
};

export default HomeView;