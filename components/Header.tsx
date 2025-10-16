
import React from 'react';

const LeafIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <LeafIcon />
          <h1 className="text-2xl font-bold text-gray-800">AI Soil Regeneration Monitor</h1>
        </div>
        <p className="hidden md:block text-sm text-gray-600">Precision Agriculture for a Sustainable Future</p>
      </div>
    </header>
  );
};

export default Header;
