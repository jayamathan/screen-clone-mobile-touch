
import React from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { CirclePlus } from 'lucide-react';

const RedeemPointsPage = () => {
  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-4">My Rewards</h2>
        
        <Tabs defaultValue="redeem">
          <TabsList className="grid w-full grid-cols-2 mb-6">
            <TabsTrigger value="rewards">REWARDS</TabsTrigger>
            <TabsTrigger value="redeem">REDEEM POINTS</TabsTrigger>
          </TabsList>
          
          <TabsContent value="rewards" className="mt-2">
            <Card className="p-6">
              <p className="text-center text-gray-500">You have no rewards yet.</p>
            </Card>
          </TabsContent>
          
          <TabsContent value="redeem" className="mt-2">
            <div className="flex flex-col items-center">
              <div className="mb-8 mt-4 relative">
                <div className="w-64 h-40 bg-tickit-teal rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden">
                  <div className="absolute inset-0 opacity-20 bg-pattern"></div>
                  <div className="text-white text-center z-10">
                    <div className="text-2xl font-bold mb-1">Tickit Card</div>
                    <div className="text-sm opacity-80">Virtual</div>
                  </div>
                </div>
                
                {/* Points bubbles */}
                <div className="absolute -top-3 -right-3">
                  <div className="bg-tickit-orange text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    <CirclePlus className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute top-6 -right-2">
                  <div className="bg-tickit-orange/80 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs shadow-sm">
                    +10
                  </div>
                </div>
                <div className="absolute top-16 -right-1">
                  <div className="bg-tickit-orange/60 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-sm">
                    +5
                  </div>
                </div>
              </div>
              
              <div className="bg-orange-100 p-4 rounded-lg mb-4 text-center max-w-xs">
                <p className="text-sm mb-2">
                  <span className="font-medium">Almost there!</span> You can generate your virtual card once you earn at least 50 points.
                </p>
                <div className="flex justify-center gap-2 mt-2">
                  <div className="text-xs py-1 px-2 bg-white rounded text-orange-500">0/50 points</div>
                </div>
              </div>
              
              <button className="bg-tickit-teal text-white px-6 py-3 rounded-lg w-full max-w-xs font-medium">
                Explore ways to earn points
              </button>
              
              <div className="mt-6 w-full">
                <h3 className="font-bold text-lg mb-3">Points History</h3>
                <div className="bg-white rounded-lg p-5 text-center">
                  <p className="text-gray-500 text-sm">No points earned yet.</p>
                  <p className="text-gray-500 text-xs mt-1">Shop with our partners to earn points!</p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default RedeemPointsPage;
