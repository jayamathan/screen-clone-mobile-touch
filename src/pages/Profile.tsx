
import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import InfoCard from '@/components/InfoCard';
import { Link } from 'react-router-dom';

const ProfilePage = () => {
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-4">
        <div className="flex items-center mb-6">
          <div className="w-16 h-16 bg-gray-200 rounded-full mr-4"></div>
          <div>
            <h2 className="text-xl font-bold">Jayamathan S</h2>
            <p className="text-gray-500 text-sm">+971 55 123 4567</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-6">
          <Link to="/redeem-points" className="bg-white p-4 rounded-lg shadow-sm text-center">
            <p className="text-gray-500 text-sm">Earned Points</p>
            <h3 className="text-2xl font-bold text-tickit-teal">0</h3>
          </Link>
          <Link to="/redeem-points" className="bg-white p-4 rounded-lg shadow-sm text-center">
            <p className="text-gray-500 text-sm">Rewards</p>
            <h3 className="text-2xl font-bold text-tickit-orange">0</h3>
          </Link>
        </div>
        
        <InfoCard 
          title="Get to know Tickit" 
          bgColor="bg-tickit-orange"
          buttonText="Explore Rewards"
          onButtonClick={() => window.location.href = '/redeem-points'}
        >
          <p className="text-sm">Add a new card and EARN beyond! Start earning rewards with every purchase on your ENBD credit card!</p>
        </InfoCard>
        
        <InfoCard title="How to Earn Points">
          <p className="text-sm">Link your credit/debit card to get more points. It's secure and safe. You will never be charged.</p>
        </InfoCard>
        
        <InfoCard title="How to Earn Points">
          <p className="text-sm">Earn between 0.5% to 10% cash back. Check the app for the percentage (shown next to each outlet logo).</p>
        </InfoCard>
        
        <InfoCard title="Steps to Redeem Points">
          <p className="text-sm">1 Tickit point = AED 0.04. Once you reach AED 40, you can access rewards with our partners!</p>
        </InfoCard>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default ProfilePage;
