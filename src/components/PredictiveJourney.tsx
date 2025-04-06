
import React, { useState } from 'react';
import { MapPin, Clock, ShoppingBag, Coffee, Utensils, Navigation } from 'lucide-react';

interface JourneyPoint {
  id: string;
  time: string;
  location: string;
  type: 'shopping' | 'dining' | 'entertainment' | 'services';
  icon: React.ReactNode;
  offer: {
    partner: string;
    cashback: string;
    description: string;
  } | null;
  probability: number; // 0-100
  completed: boolean;
}

const mockJourney: JourneyPoint[] = [
  {
    id: '1',
    time: '08:30 AM',
    location: 'Costa Coffee, Downtown',
    type: 'dining',
    icon: <Coffee className="w-5 h-5" />,
    offer: {
      partner: 'Costa Coffee',
      cashback: '4%',
      description: 'Morning coffee special'
    },
    probability: 90,
    completed: true
  },
  {
    id: '2',
    time: '12:30 PM',
    location: 'Al Baik, Dubai Mall',
    type: 'dining',
    icon: <Utensils className="w-5 h-5" />,
    offer: {
      partner: 'Al Baik',
      cashback: '5%',
      description: 'Lunch special'
    },
    probability: 75,
    completed: false
  },
  {
    id: '3',
    time: '02:00 PM',
    location: 'The Dubai Mall',
    type: 'shopping',
    icon: <ShoppingBag className="w-5 h-5" />,
    offer: {
      partner: 'Zara',
      cashback: '3%',
      description: 'Weekend promotion'
    },
    probability: 65,
    completed: false
  },
  {
    id: '4',
    time: '05:00 PM',
    location: 'Carrefour',
    type: 'shopping',
    icon: <ShoppingBag className="w-5 h-5" />,
    offer: {
      partner: 'Carrefour',
      cashback: '2%',
      description: 'Grocery shopping'
    },
    probability: 50,
    completed: false
  }
];

interface PredictiveJourneyProps {
  onClose?: () => void;
  compact?: boolean;
}

const PredictiveJourney: React.FC<PredictiveJourneyProps> = ({ onClose, compact = false }) => {
  const [journey, setJourney] = useState<JourneyPoint[]>(mockJourney);
  
  const handleActivateOffer = (id: string) => {
    // In a real app, this would activate the offer in the backend
    setJourney(prev => 
      prev.map(point => 
        point.id === id ? {...point, offer: point.offer ? {...point.offer, description: 'Activated! Ready to use'} : null} : point
      )
    );
  };
  
  if (compact) {
    // Compact version for homepage
    return (
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-lg flex items-center">
            <Navigation className="w-5 h-5 mr-1 text-tickit-teal" />
            Today's Journey
          </h3>
          <button className="text-blue-500 text-sm">See all</button>
        </div>
        
        <div className="relative">
          <div className="absolute top-0 bottom-0 left-4 w-0.5 bg-gray-200 z-0"></div>
          
          {journey.slice(0, 2).map((point, index) => (
            <div key={point.id} className="flex mb-4 relative z-10">
              <div className={`rounded-full p-2 mr-3 ${point.completed ? 'bg-green-100' : 'bg-gray-100'}`}>
                {point.icon}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{point.location}</p>
                    <p className="text-xs text-gray-500">{point.time}</p>
                  </div>
                  {point.offer && (
                    <span className="text-xs font-bold text-tickit-orange">{point.offer.cashback}</span>
                  )}
                </div>
                
                {point.offer && (
                  <div className="mt-1 text-xs text-gray-600">
                    {point.offer.description}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {journey.length > 2 && (
            <div className="text-center text-sm text-blue-500 mt-2">
              +{journey.length - 2} more stops predicted
            </div>
          )}
        </div>
      </div>
    );
  }
  
  // Full journey view
  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      <div className="flex justify-between items-center p-4 border-b">
        <h2 className="text-lg font-bold">Your Predicted Journey</h2>
        {onClose && (
          <button onClick={onClose} className="p-2">
            ✕
          </button>
        )}
      </div>
      
      <div className="flex-1 overflow-auto p-4">
        <div className="bg-gray-50 rounded-lg p-4 mb-4">
          <p className="text-sm text-gray-600 mb-1">Based on your previous activities, we've predicted your day:</p>
          <p className="text-xs text-gray-500">These suggestions update in real-time as your day changes</p>
        </div>
        
        <div className="relative">
          <div className="absolute top-0 bottom-0 left-6 w-0.5 bg-gray-200 z-0"></div>
          
          {journey.map((point, index) => (
            <div key={point.id} className="flex mb-6 relative z-10">
              <div className={`rounded-full p-3 mr-4 ${point.completed ? 'bg-green-100' : point.probability > 70 ? 'bg-tickit-teal/20' : 'bg-gray-100'}`}>
                {point.icon}
              </div>
              
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium">{point.location}</p>
                    <div className="flex items-center">
                      <Clock className="w-3 h-3 text-gray-500 mr-1" />
                      <p className="text-xs text-gray-500">{point.time}</p>
                    </div>
                  </div>
                  <div className="flex items-center">
                    {!point.completed && (
                      <span className="text-xs bg-gray-100 rounded px-2 py-1 mr-2">
                        {point.probability}% likely
                      </span>
                    )}
                    {point.completed && (
                      <span className="text-xs bg-green-100 text-green-800 rounded px-2 py-1 mr-2">
                        Completed
                      </span>
                    )}
                  </div>
                </div>
                
                {point.offer && (
                  <div className="mt-3 bg-white border border-gray-200 rounded-lg p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-medium">{point.offer.partner}</p>
                        <p className="text-xs text-gray-600">{point.offer.description}</p>
                      </div>
                      <span className="text-tickit-orange font-bold">{point.offer.cashback}</span>
                    </div>
                    
                    {!point.completed && (
                      <button 
                        onClick={() => handleActivateOffer(point.id)}
                        className="mt-2 bg-tickit-teal text-white text-sm rounded-full px-4 py-1"
                      >
                        Activate Offer
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PredictiveJourney;
