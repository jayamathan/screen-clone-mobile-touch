
import React, { useState } from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Card } from '@/components/ui/card';
import { CirclePlus } from 'lucide-react';
import { ChevronRight } from 'lucide-react';

const RedeemPointsPage = () => {
  const [animateCard, setAnimateCard] = useState(false);

  const handleCardClick = () => {
    setAnimateCard(true);
    setTimeout(() => setAnimateCard(false), 1000);
  };

  return (
    <div className="pb-24 bg-gray-50">
      <StatusBar />
      
      <div className="p-0">
        <div className="flex justify-between items-center p-4">
          <h2 className="text-2xl font-bold">Jayamathan Main</h2>
          <div className="bg-tickit-orange text-white p-1 px-4 rounded-full flex items-center">
            <span className="text-xs mr-1">AED</span>
            <span className="font-bold">0</span>
          </div>
        </div>
        
        <Tabs defaultValue="redeem" className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-0 rounded-none bg-gray-100">
            <TabsTrigger value="rewards" className="rounded-none py-3 data-[state=active]:bg-transparent">REWARDS</TabsTrigger>
            <TabsTrigger value="redeem" className="rounded-none py-3 data-[state=active]:bg-transparent data-[state=active]:border-b-2 data-[state=active]:border-tickit-orange">REDEEM POINTS</TabsTrigger>
          </TabsList>
          
          <div className="bg-tickit-orange text-white p-3 flex items-center justify-between">
            <div className="flex items-center">
              <span className="text-xl mr-2">⭐</span>
              <span>Vote for Tickit</span>
            </div>
            <ChevronRight className="w-5 h-5" />
          </div>
          
          <TabsContent value="rewards" className="mt-0 p-4">
            <Card className="p-6">
              <p className="text-center text-gray-500">You have no rewards yet.</p>
            </Card>
          </TabsContent>
          
          <TabsContent value="redeem" className="mt-0">
            <div className="flex flex-col items-center bg-white">
              <div className="mb-8 mt-8 relative">
                {/* Phone with card animation */}
                <div 
                  className={`w-64 h-96 bg-gray-200 border-8 border-gray-300 rounded-3xl flex items-center justify-center shadow-xl relative overflow-hidden ${animateCard ? 'animate-pulse' : ''}`}
                  onClick={handleCardClick}
                >
                  {/* Phone notch */}
                  <div className="absolute top-0 w-24 h-5 bg-gray-300 rounded-b-xl z-20"></div>
                  
                  {/* Signal circles */}
                  <div className="absolute top-16 right-8">
                    <div className="bg-tickit-teal/30 w-8 h-8 rounded-full flex items-center justify-center">
                      <div className="bg-tickit-teal/50 w-6 h-6 rounded-full flex items-center justify-center">
                        <div className="bg-tickit-teal w-3 h-3 rounded-full"></div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Card in phone */}
                  <div className="w-full h-48 bg-tickit-teal rounded-lg flex items-center justify-center shadow-lg relative overflow-hidden mx-4">
                    <div className="absolute inset-0 opacity-20 bg-pattern"></div>
                    <img src="/lovable-uploads/bebca77e-6216-405b-8d9a-383ddec9ecb4.png" alt="Tickit Card" className="w-full h-full object-contain" />
                  </div>
                </div>
                
                {/* Points bubbles */}
                <div className="absolute -top-3 -right-3">
                  <div className="bg-tickit-orange text-white rounded-full w-8 h-8 flex items-center justify-center shadow-md">
                    <CirclePlus className="w-5 h-5" />
                  </div>
                </div>
                <div className="absolute top-6 right-0">
                  <div className="bg-tickit-orange/80 text-white rounded-full w-12 h-12 flex items-center justify-center text-lg font-bold shadow-sm">
                    +10
                  </div>
                </div>
                <div className="absolute -bottom-12 -right-8">
                  <div className="bg-tickit-teal/60 text-white rounded-full w-24 h-24 flex items-center justify-center text-3xl font-bold shadow-sm">
                    +10
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-8 text-center max-w-md">
                <p className="text-lg font-medium mb-6">
                  Almost there! You can generate your virtual card once you earn at least 50 points.
                </p>
                
                <div className="flex justify-center gap-2 mt-2 mb-8">
                  <div className="text-sm py-1 px-4 bg-gray-100 rounded-full text-gray-500">0/50 points</div>
                </div>
                
                <button className="bg-tickit-teal text-white px-6 py-3 rounded-lg w-full font-medium">
                  Explore ways to earn points
                </button>
              </div>
              
              <div className="w-full p-4 mt-6">
                <h3 className="font-bold text-lg mb-3">Points History</h3>
                <div className="bg-white rounded-lg p-5 text-center border">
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
