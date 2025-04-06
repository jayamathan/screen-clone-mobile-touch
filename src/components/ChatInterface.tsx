
import React, { useState, useRef, useEffect } from 'react';
import { X, Send, Bot } from 'lucide-react';

interface Message {
  id: number;
  text: string;
  isUser: boolean;
  timestamp: Date;
}

interface ChatInterfaceProps {
  onClose: () => void;
}

const ChatInterface: React.FC<ChatInterfaceProps> = ({ onClose }) => {
  const [messages, setMessages] = useState<Message[]>([
    { 
      id: 1, 
      text: "Hello! I'm your Tickit assistant. How can I help you with rewards, offers, or any questions about Tickit?", 
      isUser: false, 
      timestamp: new Date() 
    }
  ]);
  const [input, setInput] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);
  
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (input.trim() === '') return;
    
    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: input,
      isUser: true,
      timestamp: new Date()
    };
    
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    
    // Simulate AI response with better, more specific responses
    setTimeout(() => {
      let response = "";
      const query = input.toLowerCase();
      
      if (query.includes('reward') || query.includes('offer')) {
        response = "Based on your shopping patterns, I've curated some personalized rewards for you! Check out Al Baik with 5% cashback on your next purchase, or explore The Dubai Mall where you can earn 3% on all shopping. Would you like me to show you more options or help you redeem these rewards?";
      } else if (query.includes('point') || query.includes('redeem')) {
        response = "You currently have 0 redeem points. You need to reach 50 points to generate your virtual card! Points are earned at different rates (0.5%-10%) depending on the partner. For example, dining at Al Baik earns 5% back. Would you like to see which partners offer the highest points rates?";
      } else if (query.includes('card') || query.includes('virtual')) {
        response = "Your virtual card will be available once you accumulate 50 points. This card can be used at any of our partner stores for exclusive discounts. Keep shopping with our partners to earn those points faster!";
      } else if (query.includes('partner') || query.includes('store')) {
        response = "We have numerous partners across Dubai including Al Baik, Carrefour, The Dubai Mall, Roxy Cinemas, and many more! Each partner offers different cashback rates. Which category interests you most - dining, shopping, entertainment, or grocery?";
      } else if (query.includes('help') || query.includes('support')) {
        response = "I'm here to help with all your Tickit needs! You can ask about rewards, points, partners, or redeeming offers. If you need to speak with a human agent, tap the 'Contact our advisors' button in the app.";
      } else if (query.includes('how') && query.includes('work')) {
        response = "Tickit works in 3 simple steps: 1) Shop at our partner stores 2) Earn points based on your purchases (0.5%-10% back) 3) Redeem your points once you reach 50 points minimum. Would you like me to explain any of these steps in more detail?";
      } else {
        response = "Thank you for your message. I can help you explore rewards, check your points balance, learn about our partners, or guide you through the redemption process. What would you like to know more about?";
      }
      
      const botMessage = {
        id: messages.length + 2,
        text: response,
        isUser: false,
        timestamp: new Date()
      };
      
      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-40 flex items-end justify-center sm:items-center p-4">
      <div className="bg-white rounded-t-lg sm:rounded-lg w-full max-w-md h-[70vh] flex flex-col">
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center">
            <div className="bg-tickit-teal p-2 rounded-full mr-2">
              <Bot className="w-5 h-5 text-white" />
            </div>
            <h3 className="font-bold">Tickit Assistant</h3>
          </div>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {messages.map(message => (
            <div 
              key={message.id} 
              className={`mb-4 flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] rounded-lg p-3 ${
                  message.isUser 
                    ? 'bg-tickit-teal text-white rounded-tr-none' 
                    : 'bg-gray-100 text-gray-800 rounded-tl-none'
                }`}
              >
                {message.text}
                <div 
                  className={`text-xs mt-1 ${message.isUser ? 'text-white/70' : 'text-gray-500'}`}
                >
                  {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="p-4 border-t">
          <div className="flex items-center">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              className="flex-1 border border-gray-300 rounded-l-lg p-2 focus:outline-none focus:border-tickit-teal"
              placeholder="Type your message..."
            />
            <button 
              onClick={handleSend} 
              className="bg-tickit-teal text-white p-2 rounded-r-lg"
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
