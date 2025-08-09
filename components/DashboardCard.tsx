import React from 'react';

interface DashboardCardProps {
  title: string;
  value: string;
  change: string;
  isNegative?: boolean;
}

const DashboardCard: React.FC<DashboardCardProps> = ({ title, value, change, isNegative = false }) => {
  const changeColor = isNegative ? 'text-red-500' : 'text-green-500';
  
  return (
    <div className="bg-brand-purple p-6 rounded-lg shadow-lg">
      <h3 className="text-sm font-medium text-gray-400">{title}</h3>
      <p className="text-3xl font-bold text-white mt-2">{value}</p>
      <p className={`text-sm mt-2 ${changeColor}`}>{change}</p>
    </div>
  );
};

export default DashboardCard;