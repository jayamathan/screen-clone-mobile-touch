import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import CategoryCard from '@/components/CategoryCard';
import StoreItem from '@/components/StoreItem';
import ChatButton from '@/components/ChatButton';
import SmartRewardsSection from '@/components/SmartRewardsSection';
import FeatureButtons from '@/components/FeatureButtons';
import PredictiveJourney from '@/components/PredictiveJourney';
import IntelligentNotification, { useIntelligentNotifications } from '@/components/IntelligentNotification';

const categories = [
  { title: 'Grocery', icon: '🛒', path: '/grocery', image: 'https://images.unsplash.com/photo-1604719312566-8912e9c8a47a?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
  { title: 'Entertainment', icon: '🍿', path: '/entertainment', image: 'https://images.unsplash.com/photo-1616469829581-73993eb86b02?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
  { title: 'Beauty and Accessories', icon: '💄', path: '/beauty', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
  { title: 'Dining', icon: '🍽️', path: '/dining', image: 'https://images.unsplash.com/photo-1484659619207-9165d119dafe?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
  { title: 'Shopping', icon: '👜', path: '/shopping', image: 'https://images.unsplash.com/photo-1481437156560-3205f6a55735?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
  { title: 'Services', icon: '🔧', path: '/services', image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?ixlib=rb-1.2.1&auto=format&fit=crop&w=300&q=80' },
];

const destinations = [
  { id: 1, name: 'Al Khawaneej Walk', image: 'https://images.unsplash.com/photo-1616578492900-ea5a8fc6c341?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' }
];

const partners = [
  { id: 1, name: 'Roxy Cinemas', logo: 'https://images.unsplash.com/photo-1585647347384-2523927c85fd?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 2, name: 'Waitrose', logo: 'https://images.unsplash.com/photo-1578916171728-46686eac8d58?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 3, name: 'Virgin Megastore', logo: 'https://images.unsplash.com/photo-1604423062307-55bcdb8e36ed?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 4, name: 'Mumzworld', logo: 'https://images.unsplash.com/photo-1526766917119-8fc0b8178e2d?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 5, name: 'Noon', logo: 'https://images.unsplash.com/photo-1561069934-eee225952461?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 6, name: 'Zed', logo: 'https://images.unsplash.com/photo-1560243563-062bfc001d68?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
];

const hotspots = [
  { id: 1, name: 'ROVE Hotels', logo: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 2, name: 'Yellow Tomato', logo: 'https://images.unsplash.com/photo-1594007759138-855170ec8dc0?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 3, name: 'NAVA', logo: 'https://images.unsplash.com/photo-1572635196184-84e35138cf62?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 4, name: 'Candylicious', logo: 'https://images.unsplash.com/photo-1581798459919-959908b1a6aa?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 5, name: 'BOSE', logo: 'https://images.unsplash.com/photo-1585298723682-7115561c51b7?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 6, name: 'Sunglass Hut', logo: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 7, name: 'KIKO', logo: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
  { id: 8, name: 'JYSK', logo: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?ixlib=rb-1.2.1&auto=format&fit=crop&w=100&q=80' },
];

const HomePage = () => {
  // Initialize the notification system - fixed by directly using the hook
  const { notifications, unreadCount } = useIntelligentNotifications();
  
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar unreadCount={unreadCount} />
      
      {/* Add the IntelligentNotification component to enable notifications */}
      <IntelligentNotification />
      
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

        <SmartRewardsSection />

        <div className="mb-6">
          <PredictiveJourney compact={true} />
        </div>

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
              image={category.image}
            />
          ))}
        </div>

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
            <div className="absolute inset-0 opacity-30 bg-cover" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1498654896293-37aacf113fd9?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80')" }} />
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
              <div key={partner.id} className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center overflow-hidden">
                <img src={partner.logo} alt={partner.name} className="w-full h-full object-cover" />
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
              <div key={hotspot.id} className="bg-white rounded-lg p-2 h-16 flex items-center justify-center overflow-hidden">
                <img src={hotspot.logo} alt={hotspot.name} className="max-w-full max-h-full object-cover" />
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
      <FeatureButtons />
      <BottomNavigation />
    </div>
  );
};

export default HomePage;
