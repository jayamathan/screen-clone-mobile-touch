
import React from 'react';
import InfoCard from './InfoCard';

const WhatsAppInfoCard: React.FC = () => {
  const openWhatsApp = () => {
    window.open('https://wa.me/971501234567', '_blank');
  };
  
  return (
    <InfoCard title="AI Support on WhatsApp" bgColor="bg-green-600">
      <p className="text-sm mb-2">
        Get instant support and personalized recommendations directly on WhatsApp.
      </p>
      <button 
        onClick={openWhatsApp}
        className="bg-white text-green-600 px-4 py-2 rounded-md text-sm mt-2 font-medium flex items-center justify-center w-full"
      >
        Chat with us on WhatsApp
      </button>
    </InfoCard>
  );
};

export default WhatsAppInfoCard;
