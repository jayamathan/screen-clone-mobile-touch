
import React, { useState } from 'react';
import StatusBar from '@/components/StatusBar';
import BottomNavigation from '@/components/BottomNavigation';
import { AlertTriangle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Link } from 'react-router-dom';

const NotificationSettingsPage = () => {
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);
  
  const [settings, setSettings] = useState({
    location: true,
    offer: true,
    points: true,
    behavior: true,
    promotions: false,
    expiry: true,
    partners: false,
  });
  
  const handleToggle = (key: keyof typeof settings) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };
  
  return (
    <div className="pb-24 bg-gray-50 min-h-screen">
      <StatusBar />
      
      <div className="p-4">
        <h2 className="text-2xl font-bold mb-6">ACCOUNT NOTIFICATIONS</h2>
        
        {!notificationsEnabled ? (
          <>
            <p className="text-center text-lg mb-8 mt-12">
              We would like to send you push notifications to alert you of new activity on your account.
            </p>
            
            <p className="text-gray-500 mb-8">For example:</p>
            
            <div className="bg-tickit-orange text-white p-4 rounded-lg mb-12 flex items-start">
              <div className="bg-white bg-opacity-20 rounded-full p-2 mr-3 mt-1">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <p className="font-medium">You have a voucher that will expire today.</p>
              </div>
            </div>
            
            <div className="fixed bottom-24 left-4 right-4">
              <Button 
                onClick={() => setNotificationsEnabled(true)}
                className="w-full bg-tickit-orange text-white py-6 text-lg mb-4"
              >
                ENABLE ACCOUNT NOTIFICATIONS
              </Button>
              
              <Link to="/" className="block text-center text-tickit-orange font-medium">
                SKIP THIS STEP
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
              <div className="flex justify-between items-center">
                <h3 className="font-medium">Push Notifications</h3>
                <Switch 
                  checked={true}
                  onCheckedChange={() => {}}
                />
              </div>
              <p className="text-sm text-gray-500 mt-1">
                Receive notifications on your device
              </p>
            </div>
            
            <h3 className="font-bold mb-2">Notification Preferences</h3>
            <p className="text-sm text-gray-500 mb-4">
              Customize what notifications you receive
            </p>
            
            <div className="space-y-4">
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Location-based Notifications</h4>
                    <p className="text-sm text-gray-500">Alerts when you're near rewards</p>
                  </div>
                  <Switch 
                    checked={settings.location}
                    onCheckedChange={() => handleToggle('location')}
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Special Offers</h4>
                    <p className="text-sm text-gray-500">Limited time deals and offers</p>
                  </div>
                  <Switch 
                    checked={settings.offer}
                    onCheckedChange={() => handleToggle('offer')}
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Points & Rewards</h4>
                    <p className="text-sm text-gray-500">Updates about your points and rewards</p>
                  </div>
                  <Switch 
                    checked={settings.points}
                    onCheckedChange={() => handleToggle('points')}
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Smart Recommendations</h4>
                    <p className="text-sm text-gray-500">Personalized suggestions based on your behavior</p>
                  </div>
                  <Switch 
                    checked={settings.behavior}
                    onCheckedChange={() => handleToggle('behavior')}
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Promotions & News</h4>
                    <p className="text-sm text-gray-500">Latest news and promotional content</p>
                  </div>
                  <Switch 
                    checked={settings.promotions}
                    onCheckedChange={() => handleToggle('promotions')}
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Expiry Reminders</h4>
                    <p className="text-sm text-gray-500">Alerts when rewards are about to expire</p>
                  </div>
                  <Switch 
                    checked={settings.expiry}
                    onCheckedChange={() => handleToggle('expiry')}
                  />
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-sm p-4">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="font-medium">Partner Updates</h4>
                    <p className="text-sm text-gray-500">Updates from your favorite partners</p>
                  </div>
                  <Switch 
                    checked={settings.partners}
                    onCheckedChange={() => handleToggle('partners')}
                  />
                </div>
              </div>
            </div>
            
            <div className="mt-8">
              <Button 
                onClick={() => {}}
                className="w-full bg-tickit-teal text-white py-3"
              >
                Save Preferences
              </Button>
            </div>
          </>
        )}
      </div>
      
      <BottomNavigation />
    </div>
  );
};

export default NotificationSettingsPage;
