import React from 'react';
import { motion } from 'framer-motion';
import ChartContainer from "../../components/ui/ChartContainer.jsx";

import PlatformComparisonChart from '../../components/charts/PlatformComparisonChart.jsx';
import EngagementChart from '../../components/charts/EngagementChart.jsx';
import PostTypeChart from '../../components/charts/PostTypeChart.jsx';
import AnalyticsTable from '../../components/dashboard/AnalyticsTable.jsx';
import { platformData } from "../../data/mockData.js";

const Analytics = () => {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
      >
        <h2 className="text-2xl font-semibold text-gray-800 dark:text-gray-100">
          Analytics
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Detailed insights and performance metrics for your social media accounts.
        </p>
      </motion.div>

      {/* Platform Comparison Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.1 }}
      >
        <ChartContainer title="Platform Comparison">
          <PlatformComparisonChart data={platformData} />
        </ChartContainer>
      </motion.div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Engagement Chart */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.2 }}
        >
          <ChartContainer title="Engagement Overview">
            <EngagementChart />
          </ChartContainer>
        </motion.div>

        {/* Post Type Chart */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3, delay: 0.3 }}
        >
          <ChartContainer title="Post Type Distribution">
            <PostTypeChart />
          </ChartContainer>
        </motion.div>
      </div>

      {/* Analytics Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, delay: 0.4 }}
      >
        <AnalyticsTable data={platformData} />
      </motion.div>
    </div>
  );
};

export default Analytics;
