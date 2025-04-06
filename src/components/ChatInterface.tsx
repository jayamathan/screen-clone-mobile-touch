
import React, { useState, useRef, useEffect } from 'react';
import { User, Bot, Send, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'bot';
  timestamp: Date;
}

const ChatInterface: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your Tickit Assistant. How can I help you today?",
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<null | HTMLDivElement>(null);
  const { toast } = useToast();
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Process the user query and generate a contextual response
  const processQuery = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    
    if (lowerQuery.includes('earn') && lowerQuery.includes('points')) {
      return "You can earn Tickit points by shopping with our partner merchants. Currently, you earn between 0.5% to 10% cashback as points when you make purchases. The exact percentage is shown next to each merchant's logo in the app. You can also earn bonus points through special promotions and by referring friends!";
    } 
    else if (lowerQuery.includes('redeem') && lowerQuery.includes('points')) {
      return "You can redeem your Tickit points once you've accumulated enough value. 1 Tickit point = AED 0.04. Once you reach AED 40 (about 1,000 points), you can generate a virtual card and access special rewards with our partners. To check your current points and available rewards, visit the 'Redeem Points' section.";
    }
    else if (lowerQuery.includes('virtual') && lowerQuery.includes('card')) {
      return "The Tickit virtual card is available once you earn at least 50 points. When you reach this threshold, you'll be able to generate your card in the 'Redeem Points' section. The virtual card can be used for special discounts and offers at our partner locations.";
    }
    else if (lowerQuery.includes('location') && (lowerQuery.includes('track') || lowerQuery.includes('privacy'))) {
      return "Tickit uses your location only when you give permission and have the app open. We use this data to provide you with relevant nearby offers and rewards. You can adjust your location permissions in your device settings or in the app's notification preferences section.";
    }
    else if (lowerQuery.includes('partner') || lowerQuery.includes('store') || lowerQuery.includes('merchant')) {
      return "Tickit has partnerships with numerous merchants across categories like dining, shopping, entertainment, and groceries. Some of our popular partners include Al Baik, Carrefour, The Dubai Mall, Roxy Cinemas, and many more. You can explore all our partners in the 'Brands' section of the app.";
    }
    else if (lowerQuery.includes('notification')) {
      return "You can customize your notification preferences in the app settings. We offer several types of notifications including location-based alerts, special offers, points updates, and personalized recommendations. You can enable or disable each category based on your preferences.";
    }
    else if (lowerQuery.includes('refer') && (lowerQuery.includes('friend') || lowerQuery.includes('someone'))) {
      return "You can refer friends to Tickit by tapping on the 'Refer a friend' option at the bottom of the home screen. For each friend who signs up using your referral code, you both receive bonus points when they make their first qualifying transaction!";
    }
    else if (lowerQuery.includes('visual') && lowerQuery.includes('search')) {
      return "The Visual Search feature allows you to take photos of products, storefronts, or logos to instantly find related rewards and cashback offers. Just tap the camera icon in the bottom right corner to access this feature. It's a quick way to discover if there are rewards available for what you're looking at!";
    }
    else if (lowerQuery.includes('journey') || lowerQuery.includes('predict')) {
      return "Our Predictive Journey feature analyzes your habits and preferences to anticipate where you might go during your day, suggesting relevant rewards before you even search for them. You can view your predicted journey by tapping the compass icon in the app. This helps you maximize your rewards throughout the day!";
    }
    else {
      return "I'm here to help with any questions about Tickit rewards, points, partner merchants, or how to get the most out of your experience. You can ask about earning or redeeming points, our partner stores, special features like Visual Search or Predictive Journey, or anything else related to Tickit!";
    }
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      sender: 'user',
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);
    
    // Simulate thinking time
    setTimeout(() => {
      const response = processQuery(input);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: response,
        sender: 'bot',
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
      
      // If the user asked about a feature, show a toast with additional info
      if (input.toLowerCase().includes('visual search')) {
        toast({
          title: "Try Visual Search",
          description: "Tap the camera icon to scan products and find rewards!",
          duration: 5000,
        });
      } else if (input.toLowerCase().includes('journey') || input.toLowerCase().includes('predict')) {
        toast({
          title: "Check Your Journey",
          description: "Tap the compass icon to see your predicted stops today!",
          duration: 5000,
        });
      }
    }, 1500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center p-4">
      <div className="bg-white w-full max-w-md rounded-xl overflow-hidden flex flex-col h-[80vh] max-h-[600px]">
        <div className="p-3 bg-tickit-teal text-white flex justify-between items-center">
          <h2 className="font-bold text-lg">Tickit Assistant</h2>
          <button onClick={onClose} className="p-1">
            <X className="w-6 h-6" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
          {messages.map(message => (
            <div
              key={message.id}
              className={`mb-4 flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`flex items-start max-w-[80%] ${message.sender === 'user' ? 'flex-row-reverse' : ''}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                  message.sender === 'user' ? 'bg-tickit-orange ml-2' : 'bg-tickit-teal mr-2'
                }`}>
                  {message.sender === 'user' ? (
                    <User className="w-4 h-4 text-white" />
                  ) : (
                    <Bot className="w-4 h-4 text-white" />
                  )}
                </div>
                <div
                  className={`rounded-2xl py-2 px-4 ${
                    message.sender === 'user'
                      ? 'bg-tickit-orange text-white rounded-tr-none'
                      : 'bg-white text-gray-800 border rounded-tl-none'
                  }`}
                >
                  {message.text}
                  <div className={`text-xs mt-1 ${
                    message.sender === 'user' ? 'text-white/70' : 'text-gray-400'
                  }`}>
                    {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="mb-4 flex justify-start">
              <div className="flex items-start max-w-[80%]">
                <div className="w-8 h-8 rounded-full bg-tickit-teal flex items-center justify-center mr-2">
                  <Bot className="w-4 h-4 text-white" />
                </div>
                <div className="bg-white border rounded-2xl py-2 px-4 rounded-tl-none">
                  <div className="flex space-x-2 items-center">
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    <div className="w-2 h-2 bg-gray-300 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                  </div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>
        
        <div className="p-3 border-t flex gap-2">
          <textarea
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message here..."
            className="flex-1 bg-gray-100 rounded-lg py-2 px-3 focus:outline-none focus:ring-1 focus:ring-tickit-teal resize-none"
            rows={1}
          />
          <Button 
            onClick={handleSend} 
            className="bg-tickit-teal hover:bg-tickit-teal/90 p-2 rounded-lg"
            disabled={!input.trim()}
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
