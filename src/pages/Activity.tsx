
import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import { Loader2 } from 'lucide-react';

const activities = [
  {
    id: 1,
    title: 'Linked Card',
    subtitle: 'ends with 3003',
    date: '2024-04-05',
  },
  {
    id: 2,
    title: 'Registered Your Account',
    subtitle: 'You registered your account, welcome!',
    date: '2024-04-01',
  },
];

const ActivityPage = () => {
  const [loading, setLoading] = React.useState(false);
  
  const handleLoadMore = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1500);
  };
  
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4">ACTIVITY</h2>
        
        <div className="bg-white rounded-lg shadow-sm">
          {activities.map((activity) => (
            <div key={activity.id} className="p-4 border-b border-gray-200">
              <h3 className="text-lg font-semibold">{activity.title}</h3>
              <p className="text-gray-500">{activity.subtitle}</p>
            </div>
          ))}
        </div>
        
        <button 
          onClick={handleLoadMore}
          disabled={loading}
          className={`mt-6 w-full py-4 rounded-lg ${loading ? 'bg-orange-400' : 'bg-tickit-orange'} text-white font-medium flex items-center justify-center`}
        >
          {loading ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Loading...
            </>
          ) : (
            'LOAD MORE'
          )}
        </button>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default ActivityPage;
