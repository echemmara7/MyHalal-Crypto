import React from 'react';
import { useNavigate } from 'react-router-dom';
import HalalBadge from './halal-badge';

const CryptoCard = ({ crypto }) => {
  const { name, symbol, price, change, isHalal } = crypto;
  const navigate = useNavigate();
  
  return (
    <div 
      className="bg-[var(--card-bg)] rounded-xl p-4 shadow-sm border border-[var(--border-color)] hover:shadow-md transition-all halal-card cursor-pointer"
      onClick={() => navigate(`/trade/${symbol}`)}
    >
      <div className="flex justify-between items-start mb-3">
        <div>
          <h3 className="font-semibold">{name}</h3>
          <span className="text-sm text-gray-500 dark:text-gray-400">{symbol}</span>
        </div>
        <HalalBadge isHalal={isHalal} />
      </div>
      <div className="flex justify-between items-end">
        <span className="text-xl font-bold">{price}</span>
        <span className={`text-sm ${change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
          {change}
        </span>
      </div>
    </div>
  );
};

export default CryptoCard;