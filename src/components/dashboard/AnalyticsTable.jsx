import React from 'react';
import { motion } from 'framer-motion';
import Table from '../../components/ui/Table.jsx'; // ✅ correct path
import { platformData } from '../../data/mockData.js'; // ✅ example data import

const AnalyticsTable = ({ data = platformData }) => {
  const columns = [
    {
      key: 'platform',
      label: 'Platform',
      render: (value) => (
        <div className="flex items-center gap-3">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold ${
              value === 'Instagram'
                ? 'bg-gradient-to-r from-purple-500 to-pink-500'
                : value === 'Twitter'
                ? 'bg-blue-500'
                : value === 'Facebook'
                ? 'bg-blue-600'
                : value === 'TikTok'
                ? 'bg-black'
                : value === 'LinkedIn'
                ? 'bg-blue-700'
                : 'bg-gray-500'
            }`}
          >
            {value.charAt(0)}
          </div>
          <span className="font-medium text-gray-800 dark:text-gray-100">{value}</span>
        </div>
      ),
    },
    {
      key: 'followers',
      label: 'Followers',
      render: (value) => <span>{value.toLocaleString()}</span>,
    },
    {
      key: 'engagement',
      label: 'Engagement Rate',
      render: (value) => (
        <div className="w-full">
          <div className="flex justify-between text-sm">
            <span>{value}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-dark-700 h-2 rounded-full mt-1">
            <div
              className="bg-primary-600 h-2 rounded-full"
              style={{ width: `${Math.min(value * 10, 100)}%` }}
            />
          </div>
        </div>
      ),
    },
    {
      key: 'reach',
      label: 'Reach',
      render: (value) => <span>{value.toLocaleString()}</span>,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
          Platform Performance
        </h2>
        <button className="px-4 py-2 text-sm font-medium bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
          Export Data
        </button>
      </div>

      {/* Table */}
      <Table
        columns={columns}
        data={data}
        emptyMessage="No platform data available"
      />
    </div>
  );
};

export default AnalyticsTable;
