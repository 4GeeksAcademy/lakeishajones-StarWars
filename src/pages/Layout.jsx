import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from '../context/AppContext';
import Navbar from '../components/Navbar';         
import HomeView from '../components/HomeView';    
import FavoritesView from '../components/FavoritesView'; 
import DetailsModal from '../components/DetailsModal';    
import SearchBar from '../components/SearchBar';    
import { fetchData } from '../services/apiService';
import { Star } from 'lucide-react';
import '../index.css';


const LayoutContent = () => {
  const [currentView, setCurrentView] = useState('home');
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedType, setSelectedType] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const { 
    favorites, 
    setPeople, 
    setVehicles, 
    setPlanets, 
    setLoading, 
    setError 
  } = useApp();

  // Load data on mount
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const [peopleData, vehiclesData, planetsData] = await Promise.all([
          fetchData('people'),
          fetchData('vehicles'),
          fetchData('planets')
        ]);

        setPeople(peopleData.slice(0, 12));
        setVehicles(vehiclesData.slice(0, 12));
        setPlanets(planetsData.slice(0, 12));
      } catch (err) {
        setError('Failed to load Star Wars data. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [setPeople, setVehicles, setPlanets, setLoading, setError]);

  const handleDetailsClick = (item, type) => {
    setSelectedItem(item);
    setSelectedType(type);
    setShowModal(true);
  };

  const handleSearch = (term) => {
    setSearchTerm(term);
    setCurrentView('home');
  };

  return (
    <div style={{ backgroundColor: '#0d1117', minHeight: '100vh' }}>
      <Navbar 
        currentView={currentView}
        setCurrentView={setCurrentView}
        favoritesCount={favorites.length}
      />
      
      <div className="container py-4">
        <div className="text-center mb-4">
          <h1 className="text-warning mb-3">
            <Star size={32} style={{ marginRight: '8px' }} />
            Star Wars Databank
            <Star size={32} style={{ marginLeft: '8px' }} />
          </h1>
          <p className="text-light">Explore the galaxy and save your favorites!</p>
        </div>

        {currentView === 'home' && (
          <SearchBar onSearch={handleSearch} />
        )}

        {currentView === 'home' && (
          <HomeView 
            onDetailsClick={handleDetailsClick} 
            searchTerm={searchTerm}
          />
        )}

        {currentView === 'favorites' && (
          <FavoritesView onDetailsClick={handleDetailsClick} />
        )}
      </div>

      <DetailsModal 
        item={selectedItem}
        type={selectedType}
        isOpen={showModal}
        onClose={() => setShowModal(false)}
      />
    </div>
  );
};

// Main Layout with Provider
const Layout = () => {
  return (
    <AppProvider>
      <LayoutContent />
    </AppProvider>
  );
};

export default Layout;

