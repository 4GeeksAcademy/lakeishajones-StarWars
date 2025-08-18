import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { fetchDetails } from '../services/apiService';
import StarWarsImage from './StarWarsImage';

const DetailsModal = ({ item, type, isOpen, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && item) {
      setLoading(true);
      fetchDetails(type, item.uid).then(data => {
        setDetails(data);
        setLoading(false);
      });
    }
  }, [isOpen, item, type]);

  if (!isOpen) return null;

  const renderDetails = () => {
    if (loading) {
      return (
        <div className="loading-container">
          <div className="spinner"></div>
        </div>
      );
    }
    
    if (!details) return <p>No details available.</p>;

    const props = details.properties;
    
    return (
      <div className="modal-content-row">
        <div className="modal-image">
          <StarWarsImage 
            type={type}
            uid={item.uid}
            name={item.name}
            style={{ height: '300px', borderRadius: '8px' }}
          />
        </div>
        <div className="modal-details">
          <h4>{props.name || item.name}</h4>
          <div className="mt-3">
            {Object.entries(props).map(([key, value]) => {
              if (key === 'name' || key === 'url' || key === 'created' || key === 'edited') return null;
              return (
                <div key={key} className="detail-item">
                  <span className="detail-label">{key.replace(/_/g, ' ')}:</span>
                  <span className="detail-value">{value || 'Unknown'}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="modal" onClick={onClose}>
      <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h5 className="modal-title">{item?.name} Details</h5>
          <button className="btn-close" onClick={onClose}>
            <X size={18} />
          </button>
        </div>
        <div className="modal-body">
          {renderDetails()}
        </div>
        <div className="modal-footer">
          <button className="btn btn-secondary" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailsModal;