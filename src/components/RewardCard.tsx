
import React from 'react';

interface Reward {
  id: number;
  title: string;
  category: string;
  cashback: string;
  image: string;
  reason: string;
}

interface RewardCardProps {
  reward: Reward;
}

const RewardCard: React.FC<RewardCardProps> = ({ reward }) => {
  return (
    <div className="min-w-[200px] bg-white rounded-lg shadow-sm overflow-hidden flex-shrink-0">
      <div className="h-24 relative">
        <img src={reward.image} alt={reward.title} className="w-full h-full object-cover" />
        <div className="absolute top-2 right-2 bg-tickit-orange text-white text-xs py-1 px-2 rounded-full">
          {reward.cashback} back
        </div>
      </div>
      <div className="p-3">
        <h4 className="font-bold text-sm">{reward.title}</h4>
        <div className="text-xs text-gray-500">{reward.category}</div>
        <div className="mt-2 text-xs text-tickit-teal">{reward.reason}</div>
      </div>
    </div>
  );
};

export default RewardCard;
