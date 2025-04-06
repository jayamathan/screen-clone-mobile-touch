
import React from 'react';
import { Link } from 'react-router-dom';

interface CategoryCardProps {
  title: string;
  icon: string;
  path: string;
  image?: string;
}

const CategoryCard: React.FC<CategoryCardProps> = ({ title, icon, path, image }) => {
  return (
    <Link to={path} className="bg-white rounded-lg p-4 h-24 flex flex-col items-center justify-center shadow-sm hover:shadow-md transition-shadow">
      <div className="text-center">
        {image ? (
          <div className="w-10 h-10 mb-2 overflow-hidden rounded-full mx-auto">
            <img src={image} alt={title} className="w-full h-full object-cover" />
          </div>
        ) : (
          <div className="text-2xl mb-2">
            {icon}
          </div>
        )}
        <div className="text-sm font-medium">{title}</div>
      </div>
    </Link>
  );
};

export default CategoryCard;
