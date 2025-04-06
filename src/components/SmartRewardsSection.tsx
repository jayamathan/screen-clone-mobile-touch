
import React from 'react';
import RewardCard from './RewardCard';
import { Star } from 'lucide-react';

const mockRewards = [
  {
    id: 1,
    title: 'Al Baik',
    category: 'Dining',
    cashback: '5%',
    image: '/lovable-uploads/f4affb62-3ad7-4ecb-bcaf-4ea6b49339da.png',
    reason: 'Based on your recent dining preferences'
  },
  {
    id: 2,
    title: 'The Dubai Mall',
    category: 'Shopping',
    cashback: '3%',
    image: '/lovable-uploads/1a507031-35a1-4ed0-8d39-b1b5dc426009.png',
    reason: 'You visited this location recently'
  },
  {
    id: 3,
    title: 'Carrefour',
    category: 'Grocery',
    cashback: '2%',
    image: '/lovable-uploads/f4affb62-3ad7-4ecb-bcaf-4ea6b49339da.png',
    reason: 'Popular this week'
  },
];

const SmartRewardsSection: React.FC = () => {
  return (
    <div className="mb-6">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-bold text-lg flex items-center">
          <Star className="w-5 h-5 mr-1 text-yellow-500" />
          Smart Rewards
        </h3>
        <button className="text-blue-500 text-sm">See all</button>
      </div>
      
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-none">
        {mockRewards.map(reward => (
          <RewardCard key={reward.id} reward={reward} />
        ))}
      </div>
    </div>
  );
};

export default SmartRewardsSection;
