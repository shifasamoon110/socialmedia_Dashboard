import React from 'react';
import Card from '../../components/ui/Card.jsx';
import { HiTrendingUp, HiTrendingDown } from 'react-icons/hi';

const StatCard = ({ title, value, change, changeType, icon }) => {
  return (
    <Card className="p-4 flex flex-col space-y-2">
      {/* Icon and Change */}
      <div className="flex justify-between items-center">
        <div className="text-2xl">{icon}</div>
        <div
          className={`flex items-center text-sm font-medium ${
            changeType === 'increase'
              ? 'text-green-600 dark:text-green-400'
              : 'text-red-600 dark:text-red-400'
          }`}
        >
          {changeType === 'increase' ? (
            <HiTrendingUp className="w-4 h-4 mr-1" />
          ) : (
            <HiTrendingDown className="w-4 h-4 mr-1" />
          )}
          {change}
        </div>
      </div>

      {/* Value */}
      <div className="text-xl font-semibold text-gray-900 dark:text-gray-100">{value}</div>

      {/* Title */}
      <div className="text-sm text-gray-500 dark:text-gray-400">{title}</div>
    </Card>
  );
};

export default StatCard;
