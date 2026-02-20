
import React from 'react';
import { Link } from 'react-router-dom';

interface SectionTitleProps {
  title: string;
  icon?: string;
  viewAllLink?: string;
  className?: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ title, icon, viewAllLink, className = '' }) => {
  return (
    <div className={`flex items-center justify-between mb-4 ${className}`}>
      <div className="flex items-center gap-2">
        {icon && (
          <div className="relative">
            <i className={`fa-solid ${icon} ${icon === 'fa-tower-broadcast' ? 'text-red-500' : 'text-blue-500'} text-sm`}></i>
            {icon === 'fa-tower-broadcast' && (
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full aura-live"></span>
            )}
          </div>
        )}
        <h2 className="text-lg font-black uppercase tracking-tight">{title}</h2>
      </div>
      {viewAllLink && (
        <Link to={viewAllLink} className="text-xs font-bold text-blue-400 hover:text-blue-300 uppercase tracking-widest">
          Ver Tudo
        </Link>
      )}
    </div>
  );
};

export default SectionTitle;
