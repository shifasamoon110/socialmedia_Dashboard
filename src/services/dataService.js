import { socialMediaAPI, analyticsAPI, userAPI } from './api';

// Social Media Data Service
export const dataService = {
  // Get dashboard overview data
  getDashboardData: async () => {
    try {
      const [activities, analytics, userStats] = await Promise.all([
        socialMediaAPI.getActivities({ limit: 10, sortBy: 'publishedAt', sortOrder: 'desc' }),
        analyticsAPI.getDashboardAnalytics({ days: 30 }),
        userAPI.getUserStats()
      ]);

      return {
        activities: activities.data.data?.activities || [],
        analytics: analytics.data.data || {},
        userStats: userStats.data.data || {}
      };
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
      throw error;
    }
  },

  // Get analytics data
  getAnalyticsData: async (params = {}) => {
    try {
      const [overview, growth, engagement, content] = await Promise.all([
        analyticsAPI.getOverview(params),
        analyticsAPI.getGrowthTrends(params),
        analyticsAPI.getEngagementAnalytics(params),
        analyticsAPI.getContentPerformance(params)
      ]);

      return {
        overview: overview.data.data || {},
        growth: growth.data.data || {},
        engagement: engagement.data.data || {},
        content: content.data.data || {}
      };
    } catch (error) {
      console.error('Error fetching analytics data:', error);
      throw error;
    }
  },

  // Get social media activities
  getActivities: async (params = {}) => {
    try {
      const response = await socialMediaAPI.getActivities(params);
      return response.data.data || {};
    } catch (error) {
      console.error('Error fetching activities:', error);
      throw error;
    }
  },

  // Get trending content
  getTrendingContent: async (params = {}) => {
    try {
      const response = await socialMediaAPI.getTrendingContent(params);
      return response.data.data || [];
    } catch (error) {
      console.error('Error fetching trending content:', error);
      throw error;
    }
  },

  // Get activity summary
  getActivitySummary: async (params = {}) => {
    try {
      const response = await socialMediaAPI.getActivitySummary(params);
      return response.data.data || {};
    } catch (error) {
      console.error('Error fetching activity summary:', error);
      throw error;
    }
  },

  // Create new activity
  createActivity: async (activityData) => {
    try {
      const response = await socialMediaAPI.createActivity(activityData);
      return response.data.data;
    } catch (error) {
      console.error('Error creating activity:', error);
      throw error;
    }
  },

  // Update activity metrics
  updateActivityMetrics: async (id, metrics) => {
    try {
      const response = await socialMediaAPI.updateActivityMetrics(id, metrics);
      return response.data.data;
    } catch (error) {
      console.error('Error updating activity metrics:', error);
      throw error;
    }
  },

  // Connect social media account
  connectSocialAccount: async (accountData) => {
    try {
      const response = await userAPI.connectSocialAccount(accountData);
      return response.data.data;
    } catch (error) {
      console.error('Error connecting social account:', error);
      throw error;
    }
  },

  // Disconnect social media account
  disconnectSocialAccount: async (platform) => {
    try {
      const response = await userAPI.disconnectSocialAccount(platform);
      return response.data;
    } catch (error) {
      console.error('Error disconnecting social account:', error);
      throw error;
    }
  },

  // Get platform-specific data
  getPlatformData: async (platform, params = {}) => {
    try {
      const [activities, analytics] = await Promise.all([
        socialMediaAPI.getPlatformActivities(platform, params),
        analyticsAPI.getPlatformAnalytics(platform, params)
      ]);

      return {
        activities: activities.data.data || {},
        analytics: analytics.data.data || {}
      };
    } catch (error) {
      console.error(`Error fetching ${platform} data:`, error);
      throw error;
    }
  }
};

// Mock data fallback (for when backend is not available)
export const mockDataService = {
  getDashboardData: async () => {
    // Return mock data structure
    return {
      activities: [],
      analytics: {
        overview: {},
        platformComparison: [],
        growthTrends: [],
        recentActivities: [],
        topContent: []
      },
      userStats: {
        totalAccounts: 0,
        connectedAccounts: 0,
        accountBreakdown: {},
        memberSince: new Date(),
        lastLogin: new Date()
      }
    };
  },

  getAnalyticsData: async () => {
    return {
      overview: {},
      growth: {},
      engagement: {},
      content: {}
    };
  },

  getActivities: async () => {
    return {
      activities: [],
      pagination: {
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
        itemsPerPage: 20
      }
    };
  }
};

export default dataService;






