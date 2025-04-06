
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
    
    // Simulate AI response
    setTimeout(() => {
      let response = "I'm processing your request...";
      
      if (input.toLowerCase().includes('reward') || input.toLowerCase().includes('offer')) {
        response = "We have several rewards that might interest you! Check the Smart Rewards section on the home page for personalized recommendations.";
      } else if (input.toLowerCase().includes('point') || input.toLowerCase().includes('redeem')) {
        response = "You currently have 0 redeem points. You can earn points by shopping at our partner stores!";
      } else if (input.toLowerCase().includes('help') || input.toLowerCase().includes('support')) {
        response = "I'm here to help! You can ask me about rewards, points, partners, or any other Tickit feature.";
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
          <div className="mt-2 text-xs text-gray-500 text-center">
            You can also reach us on WhatsApp at +971 50 123 4567
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
