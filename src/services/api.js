import axios from 'axios';

// Create axios instance with base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  // Register user
  register: (userData) => api.post('/auth/register', userData),
  
  // Login user
  login: (credentials) => api.post('/auth/login', credentials),
  
  // Logout user
  logout: () => api.post('/auth/logout'),
  
  // Get current user
  getCurrentUser: () => api.get('/auth/me'),
  
  // Update profile
  updateProfile: (profileData) => api.put('/auth/profile', profileData),
  
  // Change password
  changePassword: (passwordData) => api.put('/auth/password', passwordData),
};

// User API
export const userAPI = {
  // Get dashboard data
  getDashboard: () => api.get('/user/dashboard'),
  
  // Connect social media account
  connectSocialAccount: (accountData) => api.post('/user/social-accounts', accountData),
  
  // Disconnect social media account
  disconnectSocialAccount: (platform) => api.delete(`/user/social-accounts/${platform}`),
  
  // Update preferences
  updatePreferences: (preferences) => api.put('/user/preferences', preferences),
  
  // Get user stats
  getUserStats: () => api.get('/user/stats'),
  
  // Delete account
  deleteAccount: (password) => api.delete('/user/account', { data: { password } }),
};

// Social Media API
export const socialMediaAPI = {
  // Get all activities
  getActivities: (params = {}) => api.get('/social-media/activities', { params }),
  
  // Get activity by ID
  getActivity: (id) => api.get(`/social-media/activities/${id}`),
  
  // Create activity
  createActivity: (activityData) => api.post('/social-media/activities', activityData),
  
  // Update activity metrics
  updateActivityMetrics: (id, metrics) => api.put(`/social-media/activities/${id}/metrics`, metrics),
  
  // Get trending content
  getTrendingContent: (params = {}) => api.get('/social-media/trending', { params }),
  
  // Get activity summary
  getActivitySummary: (params = {}) => api.get('/social-media/summary', { params }),
  
  // Delete activity
  deleteActivity: (id) => api.delete(`/social-media/activities/${id}`),
  
  // Get platform-specific activities
  getPlatformActivities: (platform, params = {}) => api.get(`/social-media/activities/platform/${platform}`, { params }),
};

// Analytics API
export const analyticsAPI = {
  // Get analytics overview
  getOverview: (params = {}) => api.get('/analytics/overview', { params }),
  
  // Get platform analytics
  getPlatformAnalytics: (platform, params = {}) => api.get(`/analytics/platform/${platform}`, { params }),
  
  // Get growth trends
  getGrowthTrends: (params = {}) => api.get('/analytics/growth', { params }),
  
  // Get engagement analytics
  getEngagementAnalytics: (params = {}) => api.get('/analytics/engagement', { params }),
  
  // Get content performance
  getContentPerformance: (params = {}) => api.get('/analytics/content', { params }),
  
  // Create analytics record
  createAnalyticsRecord: (analyticsData) => api.post('/analytics', analyticsData),
  
  // Get dashboard analytics
  getDashboardAnalytics: (params = {}) => api.get('/analytics/dashboard', { params }),
};

// Health check
export const healthCheck = () => api.get('/health');

export default api;






