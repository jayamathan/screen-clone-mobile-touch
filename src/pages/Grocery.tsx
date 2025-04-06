
import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import StoreItem from '@/components/StoreItem';
import { ChevronLeft } from 'lucide-react';
import { Link } from 'react-router-dom';

const groceryStores = [
  { name: 'AlMaya Supermarket', distance: '0.9 km | Tecom', cashback: '10% cashback' },
  { name: 'Al Maya Market', distance: '1.8 km | JLT', cashback: '5% cashback' },
  { name: 'Al Maya Supermarket', distance: '2.9 km | Marina', cashback: '5% cashback' },
  { name: 'Al Maya pharmacy', distance: '3.0 km', cashback: '3% cashback' },
  { name: 'Spinneys', distance: '1 min drive | 200 m', cashback: '3% cashback' },
  { name: 'Carrefour', distance: '10 min walk | 800m', cashback: '5% cashback' },
  { name: 'Carrefour Market', distance: '15 min walk | 1km', cashback: '4% cashback' },
  { name: 'Pinpoint', distance: 'Romana', cashback: '5% cashback' },
  { name: 'Grandiose', distance: '10 min drive | 3.5 km', cashback: '4% cashback' },
  { name: 'Giant', distance: '6 min drive | 2.5 km', cashback: '2.5% cashback' },
  { name: 'Grandiose Supermarket', distance: '15 min drive | 8.2 km', cashback: '3% cashback' },
  { name: 'Leemart', distance: '10 min drive | 6.2 km', cashback: '2% cashback' },
  { name: 'Lulu Mart', distance: '12 min drive | 7.4 km', cashback: '6% cashback' },
  { name: 'Union Coop', distance: '5 min drive | 1.3 km', cashback: '3% cashback' },
];

const GroceryPage = () => {
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-4">
        <Link to="/" className="flex items-center text-tickit-teal mb-4">
          <ChevronLeft className="w-5 h-5" />
          <span>CATEGORIES</span>
        </Link>
        
        <h2 className="text-xl font-bold mb-4">Grocery</h2>
        
        <div className="bg-white rounded-lg shadow-sm p-4">
          {groceryStores.map((store, index) => (
            <StoreItem 
              key={index}
              name={store.name}
              distance={store.distance}
              cashback={store.cashback}
            />
          ))}
        </div>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default GroceryPage;
