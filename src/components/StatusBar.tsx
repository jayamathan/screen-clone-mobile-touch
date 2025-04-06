
import React from 'react';
import { Bell, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';

const StatusBar = () => {
  return (
    <div className="sticky top-0 z-50 bg-white flex items-center justify-between p-4 border-b">
      <Link to="/">
        <h1 className="text-2xl font-bold text-tickit-teal">tickit</h1>
      </Link>
      <div className="flex items-center gap-4">
        <Bell className="w-6 h-6" />
        <Menu className="w-6 h-6" />
      </div>
    </div>
  );
};

export default StatusBar;
