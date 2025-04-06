
import React from 'react';
import { Home, Bell, User, Map } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const BottomNavigation = () => {
  const location = useLocation();
  const path = location.pathname;

  return (
    <div className="tickit-bottom-nav">
      <Link to="/" className={`tickit-nav-item ${path === '/' ? 'active' : ''}`}>
        <Home className="w-6 h-6" />
        <span>Home</span>
      </Link>
      <Link to="/activity" className={`tickit-nav-item ${path === '/activity' ? 'active' : ''}`}>
        <Bell className="w-6 h-6" />
        <span>Activity</span>
      </Link>
      <Link to="/profile" className={`tickit-nav-item ${path === '/profile' ? 'active' : ''}`}>
        <User className="w-6 h-6" />
        <span>Profile</span>
      </Link>
      <Link to="/brands" className={`tickit-nav-item ${path === '/brands' ? 'active' : ''}`}>
        <Map className="w-6 h-6" />
        <span>Brands</span>
      </Link>
    </div>
  );
};

export default BottomNavigation;
