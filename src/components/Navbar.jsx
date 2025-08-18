import React from 'react';
import { Star, Home, Heart } from 'lucide-react';

const Navbar = ({ currentView, setCurrentView, favoritesCount }) => {
  return (
    <nav className="navbar">
      <div className="container">
        <div className="navbar-content">
          <div className="navbar-brand">
            <Star size={20} />
            Star Wars Databank
          </div>
          
          <div className="navbar-nav">
            <button 
              className={`btn ${currentView === 'home' ? 'btn-warning' : 'btn-outline-warning'}`}
              onClick={() => setCurrentView('home')}
            >
              <Home size={16} />
              Home
            </button>
            <button 
              className={`btn ${currentView === 'favorites' ? 'btn-danger' : 'btn-outline-danger'} position-relative`}
              onClick={() => setCurrentView('favorites')}
            >
              <Heart size={16} />
              Favorites
              {favoritesCount > 0 && (
                <span className="badge">
                  {favoritesCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;