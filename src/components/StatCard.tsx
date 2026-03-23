import React from 'react';
import { StatData } from '../types';

interface StatCardProps {
  stat: StatData;
}

const StatCard: React.FC<StatCardProps> = ({ stat }) => {
  return (
    <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
      <div className="text-sm font-medium text-gray-500 mb-2">{stat.label}</div>
      <div className="flex items-end justify-between">
        <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
        <div className={`text-xs font-bold flex items-center ${stat.positive ? 'text-green-500' : 'text-red-500'}`}>
          <span className="material-symbols-outlined text-[14px]">
            {stat.positive ? 'trending_up' : 'trending_down'}
          </span>
          {stat.change}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
