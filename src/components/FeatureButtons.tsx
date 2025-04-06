
import React, { useState } from 'react';
import { Camera, Navigation, Bell } from 'lucide-react';
import VisualSearch from './VisualSearch';
import PredictiveJourney from './PredictiveJourney';
import { Link } from 'react-router-dom';

const FeatureButtons: React.FC = () => {
  const [showVisualSearch, setShowVisualSearch] = useState(false);
  const [showJourney, setShowJourney] = useState(false);
  
  return (
    <>
      <div className="fixed bottom-32 right-4 z-40 flex flex-col space-y-3">
        <button 
          onClick={() => setShowVisualSearch(true)} 
          className="w-12 h-12 bg-white text-tickit-teal rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors border border-tickit-teal"
          aria-label="Visual Search"
        >
          <Camera className="w-6 h-6" />
        </button>
        
        <button 
          onClick={() => setShowJourney(true)}
          className="w-12 h-12 bg-white text-tickit-teal rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors border border-tickit-teal"
          aria-label="Predicted Journey"
        >
          <Navigation className="w-6 h-6" />
        </button>
        
        <Link 
          to="/notifications"
          className="w-12 h-12 bg-white text-tickit-teal rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors border border-tickit-teal"
          aria-label="Notifications Settings"
        >
          <Bell className="w-6 h-6" />
        </Link>
      </div>
      
      {showVisualSearch && <VisualSearch onClose={() => setShowVisualSearch(false)} />}
      {showJourney && <PredictiveJourney onClose={() => setShowJourney(false)} />}
    </>
  );
};

export default FeatureButtons;
