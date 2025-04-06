
import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import ChatInterface from './ChatInterface';

const ChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button 
        onClick={() => setIsOpen(true)} 
        className="fixed bottom-20 right-4 z-40 w-12 h-12 bg-tickit-teal text-white rounded-full shadow-lg flex items-center justify-center hover:bg-tickit-teal/90 transition-colors"
        aria-label="Chat with Tickit Assistant"
      >
        <MessageSquare className="w-6 h-6" />
      </button>
      
      {isOpen && <ChatInterface onClose={() => setIsOpen(false)} />}
    </>
  );
};

export default ChatButton;
