import React from 'react';

const NewsTicker = ({ items }) => {
  return (
    <div className="bg-[var(--card-bg)] rounded-xl p-4 shadow-sm border border-[var(--border-color)] transition-colors duration-200">
      <div className="flex items-center mb-2">
        <h2 className="text-sm font-semibold text-gray-500">LATEST NEWS</h2>
      </div>
      <div className="overflow-hidden h-8">
        <div className="animate-marquee whitespace-nowrap">
          {items.map((item, index) => (
            <span key={index} className="mx-4 text-gray-700">• {item}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NewsTicker;