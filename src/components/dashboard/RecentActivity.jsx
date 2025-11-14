import React from 'react';
import { motion } from 'framer-motion';
import Card from '../../components/ui/Card.jsx';
import { HiHeart, HiChat, HiShare, HiEye } from 'react-icons/hi';

const recentActivities = [
  {
    id: '1',
    type: 'like',
    platform: 'Instagram',
    content: 'Your post about "Social Media Tips" received 150 likes',
    time: '2 hours ago',
    count: 150
  },
  {
    id: '2',
    type: 'comment',
    platform: 'Twitter',
    content: 'New comment on your tweet about "Digital Marketing"',
    time: '4 hours ago',
    count: 23
  },
  {
    id: '3',
    type: 'share',
    platform: 'Facebook',
    content: 'Your video was shared 45 times',
    time: '6 hours ago',
    count: 45
  },
  {
    id: '4',
    type: 'view',
    platform: 'TikTok',
    content: 'Your latest video reached 2.5K views',
    time: '8 hours ago',
    count: 2500
  },
  {
    id: '5',
    type: 'like',
    platform: 'LinkedIn',
    content: 'Your article got 89 reactions',
    time: '1 day ago',
    count: 89
  }
];

const getActivityIcon = (type) => {
  switch (type) {
    case 'like':
      return <HiHeart className="text-red-500 w-5 h-5" />;
    case 'comment':
      return <HiChat className="text-blue-500 w-5 h-5" />;
    case 'share':
      return <HiShare className="text-green-500 w-5 h-5" />;
    case 'view':
      return <HiEye className="text-gray-500 w-5 h-5" />;
    default:
      return null;
  }
};

const getPlatformColor = (platform) => {
  switch (platform) {
    case 'Instagram':
      return 'bg-gradient-to-r from-purple-500 to-pink-500';
    case 'Twitter':
      return 'bg-blue-500';
    case 'Facebook':
      return 'bg-blue-600';
    case 'TikTok':
      return 'bg-black';
    case 'LinkedIn':
      return 'bg-blue-700';
    default:
      return 'bg-gray-500';
  }
};

const RecentActivity = () => {
  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Recent Activity</h3>
        <button className="text-sm text-primary-600 hover:text-primary-500">View All</button>
      </div>

      <div className="space-y-2">
        {recentActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.1 }}
            className="flex items-start space-x-4 p-4 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-700 transition-colors"
          >
            {/* Platform Icon */}
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white font-bold ${getPlatformColor(activity.platform)}`}>
              {activity.platform.charAt(0)}
            </div>

            {/* Activity Info */}
            <div className="flex-1">
              <div className="flex items-center space-x-2 mb-1 text-sm text-gray-500 dark:text-gray-400">
                {getActivityIcon(activity.type)}
                <span className="font-semibold">{activity.platform}</span>
                <span>· {activity.time}</span>
              </div>
              <p className="text-gray-700 dark:text-gray-200 text-sm">{activity.content}</p>
            </div>

            {/* Count */}
            <div className="text-gray-500 dark:text-gray-400 font-medium text-sm">
              {activity.count.toLocaleString()}
            </div>
          </motion.div>
        ))}
      </div>
    </Card>
  );
};

export default RecentActivity;
