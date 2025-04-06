
import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';

const brands = [
  { id: 1, name: 'McDonald\'s', logo: '/placeholder.svg', cashback: '5% cashback' },
  { id: 2, name: 'Starbucks', logo: '/placeholder.svg', cashback: '3% cashback' },
  { id: 3, name: 'Zara', logo: '/placeholder.svg', cashback: '4% cashback' },
  { id: 4, name: 'H&M', logo: '/placeholder.svg', cashback: '2% cashback' },
  { id: 5, name: 'Apple', logo: '/placeholder.svg', cashback: '1% cashback' },
  { id: 6, name: 'Samsung', logo: '/placeholder.svg', cashback: '1.5% cashback' },
  { id: 7, name: 'IKEA', logo: '/placeholder.svg', cashback: '2.5% cashback' },
  { id: 8, name: 'Nike', logo: '/placeholder.svg', cashback: '3.5% cashback' },
];

const BrandsPage = () => {
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4">BRANDS</h2>
        
        <input
          type="text"
          placeholder="Search brands..."
          className="w-full p-3 mb-4 border border-gray-200 rounded-lg"
        />
        
        <div className="grid grid-cols-2 gap-4">
          {brands.map(brand => (
            <div key={brand.id} className="bg-white p-4 rounded-lg shadow-sm">
              <div className="h-12 w-12 bg-gray-100 rounded-lg mb-3 flex items-center justify-center">
                <img src={brand.logo} alt={brand.name} className="w-8 h-8" />
              </div>
              <h3 className="font-medium">{brand.name}</h3>
              <p className="text-xs text-tickit-orange">{brand.cashback}</p>
            </div>
          ))}
        </div>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default BrandsPage;
