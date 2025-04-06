
import React from 'react';
import { Star } from 'lucide-react';

interface StoreItemProps {
  name: string;
  distance?: string;
  cashback: string;
}

const StoreItem: React.FC<StoreItemProps> = ({ name, distance, cashback }) => {
  return (
    <div className="tickit-store-item">
      <div>
        <h4 className="font-medium">{name}</h4>
        {distance && <p className="text-xs text-gray-500">{distance}</p>}
      </div>
      <div className="flex items-center">
        <span className="text-xs text-tickit-orange font-medium">{cashback}</span>
        <Star className="w-4 h-4 ml-1 text-amber-400" fill="#FBBF24" />
      </div>
    </div>
  );
};

export default StoreItem;
