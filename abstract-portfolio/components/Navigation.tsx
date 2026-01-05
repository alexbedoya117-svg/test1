import React, { useState } from 'react';
import { ProjectCategory } from '../types';

interface NavigationProps {
  onNavigate: (sectionId: string, filter?: ProjectCategory | 'ALL') => void;
  activeSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ onNavigate, activeSection }) => {
  const [isHovered, setIsHovered] = useState(false);

  const navItems = [
    { 
      id: 'home', 
      label: '首页', 
      shapeClass: 'rounded-full', 
      color: 'bg-[#FFD600]', // Yellow
      filter: null
    },
    { 
      id: 'resume', 
      label: '简历', 
      shapeClass: 'rounded-none rotate-12', 
      color: 'bg-[#FF4081]', // Pink
      filter: null
    },
    { 
      id: 'work', 
      label: '平面设计', 
      shapeClass: 'rounded-tr-3xl rounded-bl-3xl', 
      color: 'bg-[#00E5FF]', // Cyan
      filter: ProjectCategory.GRAPHIC
    },
    { 
      id: 'work', 
      label: '媒体设计', 
      shapeClass: 'rounded-full scale-y-75', 
      color: 'bg-[#76FF03]', // Lime Green
      filter: ProjectCategory.MEDIA
    },
    { 
      id: 'work', 
      label: '品牌设计', 
      shapeClass: 'rounded-lg rotate-45', 
      color: 'bg-[#FF6D00]', // Orange
      filter: ProjectCategory.BRAND
    },
  ];

  return (
    <div 
      className="fixed right-8 top-1/2 transform -translate-y-1/2 z-50 flex flex-col items-end gap-8"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Rainbow Line */}
      <div className={`absolute right-[1.7rem] top-0 bottom-0 w-4 bg-gradient-to-b from-yellow-400 via-pink-500 to-cyan-400 -z-10 transition-all duration-500 border-x-2 border-black ${isHovered ? 'opacity-100 h-full' : 'opacity-0 h-0'}`}></div>

      {navItems.map((item, index) => (
        <div 
          key={`${item.id}-${item.label}`}
          className="group relative flex items-center justify-end"
        >
          {/* Label Tooltip */}
          <span 
            className={`mr-4 px-4 py-2 bg-white text-black font-bold text-sm uppercase rounded-lg border-2 border-black shadow-hard opacity-0 transform translate-x-4 transition-all duration-300 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 whitespace-nowrap`}
          >
            {item.label}
          </span>

          {/* Abstract Shape Button */}
          <button
            onClick={() => onNavigate(item.id, item.filter || undefined)}
            className={`
              w-14 h-14 ${item.shapeClass} ${item.color}
              border-2 border-black
              shadow-hard hover:shadow-hard-hover
              transition-all duration-300 ease-out
              flex items-center justify-center
              hover:z-10
              ${activeSection === item.id ? 'scale-125 ring-4 ring-white ring-offset-0' : ''}
            `}
          >
             {/* Eye detail */}
             <div className="w-4 h-4 bg-white rounded-full border-2 border-black flex items-center justify-center">
                <div className="w-1.5 h-1.5 bg-black rounded-full"></div>
             </div>
          </button>
        </div>
      ))}
    </div>
  );
};