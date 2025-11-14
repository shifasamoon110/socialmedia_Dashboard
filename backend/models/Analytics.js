const mongoose = require('mongoose');

const analyticsSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  platform: {
    type: String,
    enum: ['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube', 'all'],
    required: true,
    index: true
  },
  date: {
    type: Date,
    required: true,
    index: true
  },
  period: {
    type: String,
    enum: ['daily', 'weekly', 'monthly'],
    required: true
  },
  metrics: {
    followers: {
      current: { type: Number, default: 0 },
      change: { type: Number, default: 0 },
      changePercent: { type: Number, default: 0 }
    },
    following: {
      current: { type: Number, default: 0 },
      change: { type: Number, default: 0 }
    },
    posts: {
      total: { type: Number, default: 0 },
      new: { type: Number, default: 0 }
    },
    engagement: {
      rate: { type: Number, default: 0 },
      total: { type: Number, default: 0 },
      likes: { type: Number, default: 0 },
      comments: { type: Number, default: 0 },
      shares: { type: Number, default: 0 },
      saves: { type: Number, default: 0 }
    },
    reach: {
      total: { type: Number, default: 0 },
      unique: { type: Number, default: 0 },
      impressions: { type: Number, default: 0 }
    },
    demographics: {
      ageGroups: [{
        range: String,
        percentage: Number
      }],
      genders: [{
        gender: String,
        percentage: Number
      }],
      locations: [{
        country: String,
        percentage: Number
      }]
    },
    bestTimes: {
      hours: [{
        hour: Number,
        engagement: Number
      }],
      days: [{
        day: String,
        engagement: Number
      }]
    },
    hashtags: [{
      tag: String,
      count: Number,
      reach: Number
    }],
    topPosts: [{
      postId: String,
      platform: String,
      engagement: Number,
      reach: Number
    }]
  },
  growth: {
    followersGrowth: { type: Number, default: 0 },
    engagementGrowth: { type: Number, default: 0 },
    reachGrowth: { type: Number, default: 0 }
  },
  comparison: {
    previousPeriod: {
      followers: Number,
      engagement: Number,
      reach: Number
    },
    industryAverage: {
      engagement: Number,
      reach: Number
    }
  }
}, {
  timestamps: true
});

// Compound indexes
analyticsSchema.index({ userId: 1, platform: 1, date: -1 });
analyticsSchema.index({ userId: 1, period: 1, date: -1 });
analyticsSchema.index({ date: -1 });

// Static method to get user analytics summary
analyticsSchema.statics.getUserAnalytics = async function(userId, platform = 'all', days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const matchQuery = {
    userId: new mongoose.Types.ObjectId(userId),
    date: { $gte: startDate }
  };
  
  if (platform !== 'all') {
    matchQuery.platform = platform;
  }
  
  const pipeline = [
    { $match: matchQuery },
    {
      $group: {
        _id: null,
        totalFollowers: { $sum: '$metrics.followers.current' },
        avgEngagementRate: { $avg: '$metrics.engagement.rate' },
        totalReach: { $sum: '$metrics.reach.total' },
        totalPosts: { $sum: '$metrics.posts.new' },
        avgGrowth: { $avg: '$growth.followersGrowth' }
      }
    }
  ];
  
  return await this.aggregate(pipeline);
};

// Static method to get platform comparison
analyticsSchema.statics.getPlatformComparison = async function(userId, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const pipeline = [
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        date: { $gte: startDate },
        platform: { $ne: 'all' }
      }
    },
    {
      $group: {
        _id: '$platform',
        followers: { $avg: '$metrics.followers.current' },
        engagement: { $avg: '$metrics.engagement.rate' },
        reach: { $avg: '$metrics.reach.total' },
        posts: { $sum: '$metrics.posts.new' }
      }
    },
    {
      $sort: { followers: -1 }
    }
  ];
  
  return await this.aggregate(pipeline);
};

// Static method to get growth trends
analyticsSchema.statics.getGrowthTrends = async function(userId, platform = 'all', days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const matchQuery = {
    userId: new mongoose.Types.ObjectId(userId),
    date: { $gte: startDate }
  };
  
  if (platform !== 'all') {
    matchQuery.platform = platform;
  }
  
  return await this.find(matchQuery)
    .sort({ date: 1 })
    .select('date platform metrics.followers metrics.engagement metrics.reach growth')
    .lean();
};

// Instance method to calculate growth
analyticsSchema.methods.calculateGrowth = function(previousData) {
  if (!previousData) return;
  
  this.growth.followersGrowth = this.metrics.followers.current - previousData.metrics.followers.current;
  this.growth.engagementGrowth = this.metrics.engagement.rate - previousData.metrics.engagement.rate;
  this.growth.reachGrowth = this.metrics.reach.total - previousData.metrics.reach.total;
  
  return this.save();
};

module.exports = mongoose.model('Analytics', analyticsSchema);






