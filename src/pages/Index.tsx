
import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import CategoryCard from '@/components/CategoryCard';
import StoreItem from '@/components/StoreItem';
import ChatButton from '@/components/ChatButton';
import SmartRewardsSection from '@/components/SmartRewardsSection';
import WhatsAppInfoCard from '@/components/WhatsAppInfoCard';

const categories = [
  { title: 'Grocery', icon: '🛒', path: '/grocery' },
  { title: 'Entertainment', icon: '🍿', path: '/entertainment' },
  { title: 'Beauty and Accessories', icon: '💄', path: '/beauty' },
  { title: 'Dining', icon: '🍽️', path: '/dining' },
  { title: 'Shopping', icon: '👜', path: '/shopping' },
  { title: 'Services', icon: '🔧', path: '/services' },
];

const destinations = [
  { id: 1, name: 'Al Khawaneej Walk', image: '/lovable-uploads/1a507031-35a1-4ed0-8d39-b1b5dc426009.png' }
];

const partners = [
  { id: 1, name: 'Roxy Cinemas', logo: '/placeholder.svg' },
  { id: 2, name: 'Waitrose', logo: '/placeholder.svg' },
  { id: 3, name: 'Virgin Megastore', logo: '/placeholder.svg' },
  { id: 4, name: 'Mumzworld', logo: '/placeholder.svg' },
  { id: 5, name: 'Noon', logo: '/placeholder.svg' },
  { id: 6, name: 'Zed', logo: '/placeholder.svg' },
];

const hotspots = [
  { id: 1, name: 'ROVE Hotels', logo: '/placeholder.svg' },
  { id: 2, name: 'Yellow Tomato', logo: '/placeholder.svg' },
  { id: 3, name: 'NAVA', logo: '/placeholder.svg' },
  { id: 4, name: 'Candylicious', logo: '/placeholder.svg' },
  { id: 5, name: 'BOSE', logo: '/placeholder.svg' },
  { id: 6, name: 'Sunglass Hut', logo: '/placeholder.svg' },
  { id: 7, name: 'KIKO', logo: '/placeholder.svg' },
  { id: 8, name: 'JYSK', logo: '/placeholder.svg' },
  { id: 9, name: 'EATALY', logo: '/placeholder.svg' },
  { id: 10, name: 'COSTCO', logo: '/placeholder.svg' },
  { id: 11, name: 'MISSONI', logo: '/placeholder.svg' },
  { id: 12, name: 'MARHABA', logo: '/placeholder.svg' },
];

const HomePage = () => {
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <div>
            <h2 className="text-xl font-bold">Jayamathan S</h2>
            <div className="flex items-center">
              <span className="text-xs text-gray-500 mr-8">0 REWARDS</span>
              <span className="text-xs text-gray-500">0 REDEEM POINTS</span>
            </div>
          </div>
          <div className="bg-tickit-orange text-white rounded-full p-1 w-6 h-6 flex items-center justify-center text-xs">
            0
          </div>
        </div>

        <div className="bg-orange-100 p-3 rounded-lg mb-4 border-l-4 border-orange-500">
          <div className="flex items-center text-sm">
            <span className="mr-1">⭐</span> 
            <span className="font-medium">Vote for Tickit</span> 
            <span className="ml-1">at the International Loyalty Awards!</span>
            <span className="ml-auto text-orange-500">➡️</span>
          </div>
        </div>

        {/* Smart Rewards Section */}
        <SmartRewardsSection />

        <div className="relative bg-tickit-teal rounded-lg p-4 mb-6">
          <h3 className="text-white text-xl font-bold mb-2">Get to know Tickit</h3>
          <button className="absolute bottom-4 right-4 bg-tickit-orange text-white px-3 py-1 rounded text-xs">
            Tap to explore
          </button>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          {categories.map((category, index) => (
            <CategoryCard 
              key={index} 
              title={category.title} 
              icon={category.icon} 
              path={category.path} 
            />
          ))}
        </div>

        {/* WhatsApp Info Card */}
        <WhatsAppInfoCard />

        <div className="mb-6">
          <h3 className="font-bold text-lg mb-2">Dive deeper into Tickit</h3>
          <div className="flex space-x-4 mb-4 overflow-x-auto scrollbar-none">
            <button className="px-4 py-2 bg-tickit-teal text-white rounded-full text-sm whitespace-nowrap">
              Special Offers
            </button>
            <button className="px-4 py-2 bg-gray-200 text-gray-700 rounded-full text-sm whitespace-nowrap">
              Featured Partners
            </button>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-4 mb-4 relative overflow-hidden">
            <div className="absolute inset-0 opacity-30 bg-cover" style={{ backgroundImage: "url('/lovable-uploads/f4affb62-3ad7-4ecb-bcaf-4ea6b49339da.png')" }} />
            <div className="relative z-10">
              <div className="text-4xl font-bold mb-2">
                <div className="flex items-baseline">
                  <span className="text-xl text-orange-500">Enjoy</span>
                </div>
                <div className="flex items-baseline">
                  <span className="text-orange-500">3</span>
                  <span>%</span> 
                  <span className="ml-2">Back</span>
                </div>
              </div>
              <div className="text-sm">
                <span className="text-orange-500">with </span>
                <span className="text-tickit-teal font-bold">tickit</span>
              </div>
              <div className="text-xs mt-1">When You Dine at Delano!</div>
              
              <div className="flex gap-2 mt-4">
                <div className="w-10 h-6 bg-gray-100 rounded"></div>
                <div className="w-10 h-6 bg-gray-100 rounded"></div>
                <div className="w-10 h-6 bg-gray-100 rounded"></div>
                <div className="w-10 h-6 bg-gray-100 rounded"></div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-lg mb-2">Connect with our partners</h3>
          <div className="flex flex-wrap gap-4 mb-2">
            {partners.map(partner => (
              <div key={partner.id} className="w-12 h-12 rounded-full bg-gray-200 flex items-center justify-center">
                <img src={partner.logo} alt={partner.name} className="w-8 h-8" />
              </div>
            ))}
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-lg mb-2">Destinations</h3>
          <div className="relative rounded-lg overflow-hidden h-40 mb-2">
            <img src={destinations[0].image} alt={destinations[0].name} className="w-full h-full object-cover" />
            <div className="absolute bottom-0 left-0 p-3 bg-gradient-to-t from-black/70 to-transparent w-full">
              <h4 className="text-white font-bold">{destinations[0].name}</h4>
            </div>
          </div>
          <div className="flex justify-center mt-2">
            <div className="w-2 h-2 rounded-full bg-tickit-teal mx-1"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300 mx-1"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300 mx-1"></div>
            <div className="w-2 h-2 rounded-full bg-gray-300 mx-1"></div>
          </div>
        </div>

        <div className="mb-6">
          <h3 className="font-bold text-lg mb-2">Hotspots for Tickit points</h3>
          <div className="grid grid-cols-4 gap-4">
            {hotspots.slice(0, 8).map(hotspot => (
              <div key={hotspot.id} className="bg-white rounded-lg p-2 h-16 flex items-center justify-center">
                <img src={hotspot.logo} alt={hotspot.name} className="max-w-full max-h-full" />
              </div>
            ))}
          </div>
          <div className="text-right mt-2">
            <button className="text-blue-500 text-sm">Explore more</button>
          </div>
        </div>
        
        <div className="bg-tickit-teal rounded-lg p-6 mb-4 text-center text-white">
          <div className="mb-4">🎁</div>
          <button className="border border-white rounded-full px-6 py-2 text-sm">
            Refer a friend
          </button>
          <div className="text-sm mt-4">Stay in the loop</div>
          <div className="flex justify-center gap-4 mt-2">
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xs">f</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xs">in</span>
            </div>
            <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
              <span className="text-xs">w</span>
            </div>
          </div>
        </div>
      </div>
      
      <ChatButton />
      <BottomNavigation />
    </div>
  );
};

export default HomePage;
