
import React from 'react';

interface RewardProps {
  reward: {
    id: number;
    title: string;
    category: string;
    cashback: string;
    image: string;
    reason: string;
  };
}

const RewardCard: React.FC<RewardProps> = ({ reward }) => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-4 min-w-[240px] flex-shrink-0">
      <div className="relative h-32 mb-3 overflow-hidden rounded-lg">
        <img 
          src={reward.image} 
          alt={reward.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-0 right-0 bg-tickit-orange text-white text-xs font-bold px-2 py-1 rounded-bl-lg">
          {reward.cashback}
        </div>
      </div>
      <h3 className="font-medium mb-1">{reward.title}</h3>
      <div className="flex justify-between items-center">
        <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
          {reward.category}
        </span>
      </div>
      <p className="text-xs text-gray-500 mt-2">{reward.reason}</p>
    </div>
  );
};

export default RewardCard;
