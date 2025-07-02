import React from 'react';
import { Check, AlertTriangle } from 'lucide-react';

const HalalBadge = ({ isHalal, size = 'default' }) => {
  const sizeClasses = {
    small: 'text-xs px-1.5 py-0.5',
    default: 'text-xs px-2 py-1',
    large: 'text-sm px-3 py-1.5'
  };
  
  const iconSize = {
    small: 10,
    default: 12,
    large: 14
  };
  
  if (isHalal) {
    return (
      <span className={`bg-[#e6f7ef] text-[#00a651] ${sizeClasses[size]} rounded-full flex items-center halal-badge`}>
        <Check size={iconSize[size]} className="mr-1" /> Halal
      </span>
    );
  }
  
  return (
    <span className={`bg-[#fff5f5] text-[#e53e3e] ${sizeClasses[size]} rounded-full flex items-center`}>
      <AlertTriangle size={iconSize[size]} className="mr-1" /> Caution
    </span>
  );
};

export default HalalBadge;