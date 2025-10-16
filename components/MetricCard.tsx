
import React from 'react';

interface MetricCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  unit: string;
  colorClass: string;
}

const MetricCard: React.FC<MetricCardProps> = ({ icon, label, value, unit, colorClass }) => {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md flex items-center space-x-4 transition-transform hover:scale-105">
      <div className={`p-3 rounded-full ${colorClass}`}>
        {icon}
      </div>
      <div>
        <p className="text-sm text-gray-500 font-medium">{label}</p>
        <p className="text-2xl font-bold text-gray-800">
          {value} <span className="text-lg font-normal text-gray-600">{unit}</span>
        </p>
      </div>
    </div>
  );
};

export default MetricCard;
