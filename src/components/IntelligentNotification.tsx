
import React, { useEffect, useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Clock, Tag, ShoppingBag, Coffee, Utensils } from 'lucide-react';

interface NotificationType {
  id: string;
  type: 'location' | 'time' | 'behavior' | 'offer';
  title: string;
  message: string;
  icon: React.ReactNode;
  timestamp: Date;
  read: boolean;
  action?: string;
}

const mockNotifications: NotificationType[] = [
  {
    id: '1',
    type: 'location',
    title: 'Al Baik nearby',
    message: "You're near Al Baik! Earn 5% cashback on your order today.",
    icon: <MapPin />,
    timestamp: new Date(),
    read: false,
    action: 'View Offer'
  },
  {
    id: '2',
    type: 'time',
    title: 'Weekend Special',
    message: 'Earn double points on all grocery purchases this weekend at Carrefour!',
    icon: <Clock />,
    timestamp: new Date(Date.now() - 3600000),
    read: false,
    action: 'Activate'
  },
  {
    id: '3',
    type: 'behavior',
    title: 'Coffee after shopping?',
    message: 'We noticed you usually grab coffee after shopping. Starbucks is offering 10% back today!',
    icon: <ShoppingBag />,
    timestamp: new Date(Date.now() - 86400000),
    read: true
  },
  {
    id: '4',
    type: 'offer',
    title: 'Special offer expires soon',
    message: "Your 15% cashback at The Dubai Mall expires today. Don't miss out!",
    icon: <Tag />,
    timestamp: new Date(Date.now() - 172800000),
    read: false,
    action: 'Use Now'
  },
];

export function useIntelligentNotifications() {
  const [notifications, setNotifications] = useState<NotificationType[]>(mockNotifications);
  const { toast } = useToast();
  const [location, setLocation] = useState<{lat: number, lng: number} | null>(null);
  const [userBehavior, setUserBehavior] = useState({
    frequentStores: ['Carrefour', 'Al Baik', 'Starbucks'],
    usualShoppingDays: ['Saturday', 'Wednesday'],
    preferences: ['dining', 'coffee', 'grocery']
  });
  
  // Mock function to get user location
  useEffect(() => {
    // In a real app, we would use geolocation API
    const interval = setInterval(() => {
      // Simulate location change
      setLocation({
        lat: 25.276987 + (Math.random() * 0.01),
        lng: 55.296249 + (Math.random() * 0.01)
      });
    }, 30000);
    
    return () => clearInterval(interval);
  }, []);
  
  // Process location updates and show relevant notifications
  useEffect(() => {
    if (!location) return;
    
    // Check if user is near any partner locations
    const nearbyPartners = getNearbyPartners(location);
    
    if (nearbyPartners.length > 0 && Math.random() > 0.7) {
      const partner = nearbyPartners[0];
      const newNotification: NotificationType = {
        id: Date.now().toString(),
        type: 'location',
        title: `${partner.name} nearby`,
        message: `You're near ${partner.name}! Earn ${partner.cashback}% cashback on your purchase.`,
        icon: <MapPin />,
        timestamp: new Date(),
        read: false,
        action: 'View Offer'
      };
      
      setNotifications(prev => [newNotification, ...prev]);
      
      toast({
        title: newNotification.title,
        description: newNotification.message,
        duration: 5000,
      });
    }
  }, [location]);
  
  // Mock function to get nearby partners
  const getNearbyPartners = (location: {lat: number, lng: number}) => {
    // In a real app, this would be an API call or geofence check
    const partners = [
      { name: 'Al Baik', lat: 25.276987, lng: 55.296249, cashback: 5 },
      { name: 'Carrefour', lat: 25.275736, lng: 55.296100, cashback: 2 },
      { name: 'The Dubai Mall', lat: 25.197525, lng: 55.279598, cashback: 3 }
    ];
    
    // Find partners within 500m
    return partners.filter(partner => {
      const distance = Math.sqrt(
        Math.pow(partner.lat - location.lat, 2) + 
        Math.pow(partner.lng - location.lng, 2)
      ) * 111000; // Rough conversion to meters
      
      return distance < 500;
    });
  };
  
  // Process behavioral notification triggers
  useEffect(() => {
    const interval = setInterval(() => {
      const day = new Date().toLocaleDateString('en-US', { weekday: 'long' });
      const hour = new Date().getHours();
      
      // Weekend grocery reminder
      if ((day === 'Friday' || day === 'Saturday') && hour >= 9 && hour <= 11) {
        if (userBehavior.usualShoppingDays.includes(day) && Math.random() > 0.7) {
          const newNotification: NotificationType = {
            id: Date.now().toString(),
            type: 'behavior',
            title: 'Weekend shopping?',
            message: 'It\'s your usual shopping day! Carrefour is offering 3% extra points today.',
            icon: <ShoppingBag />,
            timestamp: new Date(),
            read: false,
            action: 'See Details'
          };
          
          setNotifications(prev => [newNotification, ...prev]);
          
          toast({
            title: newNotification.title,
            description: newNotification.message,
            duration: 5000,
          });
        }
      }
    }, 60000);
    
    return () => clearInterval(interval);
  }, [userBehavior]);
  
  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? {...notif, read: true} : notif
      )
    );
  };
  
  const clearNotification = (id: string) => {
    setNotifications(prev => prev.filter(notif => notif.id !== id));
  };
  
  return {
    notifications,
    unreadCount: notifications.filter(n => !n.read).length,
    markAsRead,
    clearNotification
  };
}

// This component uses the hook to display a notification when needed
const IntelligentNotification: React.FC = () => {
  const { notifications } = useIntelligentNotifications();
  
  return null; // This component doesn't render anything, it just processes notifications
};

export default IntelligentNotification;
