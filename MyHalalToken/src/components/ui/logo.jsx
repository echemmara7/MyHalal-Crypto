import React from 'react';

const Logo = ({ size = 'default' }) => {
  const sizeClasses = {
    small: 'text-lg',
    default: 'text-2xl',
    large: 'text-3xl'
  };
  
  return (
    <div className="flex items-center">
      <div className={`font-bold text-[#00a651] ${sizeClasses[size]}`}>MyHalal</div>
      <div className={`font-bold text-[#d4af37] ${sizeClasses[size]}`}>Crypto</div>
    </div>
  );
};

export default Logo;