// Mock data for the dashboard

export const statCards = [
  {
    title: 'Total Followers',
    value: '125.8K',
    change: '+12.5%',
    changeType: 'increase',
    icon: '👥'
  },
  {
    title: 'Engagement Rate',
    value: '4.2%',
    change: '+0.8%',
    changeType: 'increase',
    icon: '📈'
  },
  {
    title: 'Total Reach',
    value: '892.3K',
    change: '+18.2%',
    changeType: 'increase',
    icon: '👁️'
  },
  {
    title: 'Posts This Month',
    value: '47',
    change: '+5',
    changeType: 'increase',
    icon: '📝'
  }
];

export const engagementData = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  datasets: [
    {
      label: 'Engagement Rate (%)',
      data: [2.1, 2.8, 3.2, 3.5, 3.8, 4.1, 4.2, 4.0, 4.3, 4.5, 4.2, 4.2],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.1)',
      fill: true
    }
  ]
};

export const postTypeData = {
  labels: ['Images', 'Videos', 'Reels', 'Stories'],
  datasets: [
    {
      label: 'Post Types',
      data: [45, 25, 20, 10],
      borderColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444'],
      backgroundColor: ['#3B82F6', '#10B981', '#F59E0B', '#EF4444']
    }
  ]
};

export const platformComparisonData = {
  labels: ['Instagram', 'Twitter', 'Facebook', 'TikTok', 'LinkedIn'],
  datasets: [
    {
      label: 'Followers (K)',
      data: [85, 32, 45, 28, 15],
      borderColor: 'rgb(59, 130, 246)',
      backgroundColor: 'rgba(59, 130, 246, 0.8)'
    }
  ]
};

export const platformData = [
  {
    platform: 'Instagram',
    followers: 85000,
    engagement: 4.8,
    reach: 425000
  },
  {
    platform: 'Twitter',
    followers: 32000,
    engagement: 3.2,
    reach: 128000
  },
  {
    platform: 'Facebook',
    followers: 45000,
    engagement: 2.9,
    reach: 180000
  },
  {
    platform: 'TikTok',
    followers: 28000,
    engagement: 6.1,
    reach: 168000
  },
  {
    platform: 'LinkedIn',
    followers: 15000,
    engagement: 2.4,
    reach: 45000
  }
];

export const notifications = [
  {
    id: '1',
    title: 'New Follower',
    message: 'You gained 25 new followers today',
    time: '2 hours ago',
    type: 'success',
    read: false
  },
  {
    id: '2',
    title: 'Post Performance',
    message: 'Your latest post reached 10K views',
    time: '4 hours ago',
    type: 'info',
    read: false
  },
  {
    id: '3',
    title: 'Engagement Alert',
    message: 'Your engagement rate increased by 15%',
    time: '6 hours ago',
    type: 'success',
    read: true
  },
  {
    id: '4',
    title: 'Weekly Report',
    message: 'Your weekly analytics report is ready',
    time: '1 day ago',
    type: 'info',
    read: true
  },
  {
    id: '5',
    title: 'Trending Hashtag',
    message: '#SocialMediaMarketing is trending in your niche',
    time: '2 days ago',
    type: 'info',
    read: true
  }
];
