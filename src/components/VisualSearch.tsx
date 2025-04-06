
import React, { useState } from 'react';
import { Camera, X, Search } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { toast } from '@/hooks/use-toast';

interface VisualSearchProps {
  onClose: () => void;
}

const mockRewards = [
  {
    id: 1,
    title: 'Al Baik',
    category: 'Dining',
    cashback: '5%',
    image: 'https://images.unsplash.com/photo-1513639776629-7b61b0ac49cb?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    reason: 'Matched from your image'
  },
  {
    id: 2,
    title: 'The Dubai Mall',
    category: 'Shopping',
    cashback: '3%',
    image: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    reason: 'Near your location'
  },
  {
    id: 3,
    title: 'Carrefour',
    category: 'Grocery',
    cashback: '2%',
    image: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?ixlib=rb-1.2.1&auto=format&fit=crop&w=600&q=80',
    reason: 'Similar products available'
  },
];

const VisualSearch: React.FC<VisualSearchProps> = ({ onClose }) => {
  const [cameraActive, setCameraActive] = useState(false);
  const [searching, setSearching] = useState(false);
  const [results, setResults] = useState<typeof mockRewards>([]);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  
  const activateCamera = () => {
    setCameraActive(true);
  };
  
  const handleCapture = () => {
    // In a real app, this would access the device camera
    // For demo, we'll use a placeholder image
    setImagePreview('https://images.unsplash.com/photo-1615972236646-65b9d2dbfd7a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&q=80');
    setCameraActive(false);
    setSearching(true);
    
    // Simulate API call with a delay
    setTimeout(() => {
      setResults(mockRewards);
      setSearching(false);
    }, 1500);
  };
  
  const handleUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
        setSearching(true);
        
        // Simulate API call with a delay
        setTimeout(() => {
          setResults(mockRewards);
          setSearching(false);
        }, 1500);
      };
      reader.readAsDataURL(file);
    }
  };
  
  const reset = () => {
    setImagePreview(null);
    setResults([]);
    setCameraActive(false);
    setSearching(false);
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-90 z-50 flex flex-col">
      <div className="flex justify-between items-center p-4 bg-black text-white">
        <h2 className="text-lg font-bold">Visual Search</h2>
        <button onClick={onClose} className="p-2">
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <div className="flex-1 flex flex-col items-center justify-center p-4">
        {!cameraActive && !imagePreview && (
          <div className="text-center">
            <div className="mb-6">
              <Camera className="w-16 h-16 mx-auto text-white mb-4" />
              <p className="text-white text-lg mb-8">Take a photo of a product, place, or scan a QR code to find rewards</p>
            </div>
            
            <div className="space-y-4">
              <Button 
                onClick={activateCamera}
                className="w-full bg-tickit-teal hover:bg-tickit-teal/90 text-white py-3"
              >
                Take Photo
              </Button>
              
              <div className="relative">
                <Button 
                  className="w-full bg-white text-tickit-teal hover:bg-gray-100 py-3"
                >
                  Upload from Gallery
                </Button>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleUpload} 
                  className="absolute inset-0 opacity-0" 
                />
              </div>
            </div>
          </div>
        )}
        
        {cameraActive && (
          <div className="w-full h-full flex flex-col">
            <div className="flex-1 bg-gray-900 flex items-center justify-center">
              <p className="text-white text-lg">Camera preview would appear here</p>
            </div>
            
            <div className="p-4 flex justify-center">
              <button 
                onClick={handleCapture}
                className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center"
              >
                <div className="w-12 h-12 rounded-full bg-white"></div>
              </button>
            </div>
          </div>
        )}
        
        {imagePreview && (
          <div className="w-full h-full flex flex-col">
            {searching ? (
              <div className="flex-1 flex flex-col items-center justify-center">
                <img 
                  src={imagePreview} 
                  alt="Preview" 
                  className="w-full max-h-64 object-contain mb-6 opacity-50" 
                />
                <Search className="w-10 h-10 text-tickit-teal animate-pulse" />
                <p className="text-white mt-4">Identifying items in your image...</p>
              </div>
            ) : (
              <div className="flex-1 flex flex-col">
                <div className="relative mb-4">
                  <img 
                    src={imagePreview} 
                    alt="Preview" 
                    className="w-full h-40 object-cover" 
                  />
                  <div className="absolute top-2 right-2">
                    <button 
                      onClick={reset}
                      className="p-2 bg-black bg-opacity-50 rounded-full"
                    >
                      <X className="w-5 h-5 text-white" />
                    </button>
                  </div>
                </div>
                
                <div className="flex-1 overflow-auto">
                  <h3 className="text-white text-lg font-bold mb-3">Rewards found</h3>
                  {results.map(reward => (
                    <div 
                      key={reward.id}
                      className="bg-white bg-opacity-10 rounded-lg p-3 mb-3 flex"
                    >
                      <img 
                        src={reward.image} 
                        alt={reward.title} 
                        className="w-16 h-16 rounded object-cover" 
                      />
                      <div className="ml-3 flex-1">
                        <h4 className="text-white font-bold">{reward.title}</h4>
                        <div className="flex items-center">
                          <span className="text-tickit-orange font-bold">{reward.cashback}</span>
                          <span className="text-gray-300 text-sm ml-1">cashback</span>
                        </div>
                        <p className="text-gray-400 text-xs">{reward.reason}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default VisualSearch;
