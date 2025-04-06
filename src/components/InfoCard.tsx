
import React from 'react';

interface InfoCardProps {
  title: string;
  children: React.ReactNode;
  bgColor?: string;
}

const InfoCard: React.FC<InfoCardProps> = ({ title, children, bgColor = 'bg-tickit-teal' }) => {
  return (
    <div className={`${bgColor} p-4 rounded-lg text-white mb-4`}>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      {children}
      <button className="bg-white text-tickit-teal px-4 py-2 rounded-md text-sm mt-4 font-medium">
        Contact our advisors
      </button>
    </div>
  );
};

export default InfoCard;
