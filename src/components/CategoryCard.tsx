
import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  title: string;
  icon: string;
  path?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, icon, path }) => {
  const Component = path ? Link : 'div';
  const props = path ? { to: path } : {};
  
  return (
    <Component {...props} className="flex flex-col items-center p-3 bg-white rounded-lg">
      <div className="flex items-center justify-center w-10 h-10">
        <div className="text-2xl">{icon}</div>
      </div>
      <span className="text-xs mt-2 text-center">{title}</span>
    </Component>
  );
};

export default CategoryCard;
