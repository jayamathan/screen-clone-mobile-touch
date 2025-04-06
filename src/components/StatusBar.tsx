
import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

interface StatusBarProps {
  unreadCount?: number;
}

const StatusBar: React.FC<StatusBarProps> = ({ unreadCount = 2 }) => {
  return (
    <div className="sticky top-0 z-50 bg-white flex items-center justify-between p-4 border-b">
      <Link to="/">
        <h1 className="text-2xl font-bold text-tickit-teal">tickit</h1>
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/notifications" className="relative">
          <Bell className="w-6 h-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-tickit-orange text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
              {unreadCount}
            </span>
          )}
        </Link>
        <Menu className="w-6 h-6" />
      </div>
    </div>
  );
};

export default StatusBar;
