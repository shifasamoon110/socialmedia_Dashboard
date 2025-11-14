const mongoose = require('mongoose');

const socialMediaActivitySchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    index: true
  },
  platform: {
    type: String,
    enum: ['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube'],
    required: true,
    index: true
  },
  activityType: {
    type: String,
    enum: ['post', 'story', 'reel', 'video', 'tweet', 'comment', 'like', 'share', 'follow', 'unfollow'],
    required: true
  },
  content: {
    text: {
      type: String,
      maxlength: [2000, 'Content text cannot exceed 2000 characters']
    },
    media: [{
      type: {
        type: String,
        enum: ['image', 'video', 'gif', 'carousel']
      },
      url: String,
      thumbnail: String
    }],
    hashtags: [String],
    mentions: [String],
    links: [String]
  },
  metrics: {
    likes: {
      type: Number,
      default: 0
    },
    comments: {
      type: Number,
      default: 0
    },
    shares: {
      type: Number,
      default: 0
    },
    views: {
      type: Number,
      default: 0
    },
    saves: {
      type: Number,
      default: 0
    },
    reach: {
      type: Number,
      default: 0
    },
    impressions: {
      type: Number,
      default: 0
    }
  },
  engagement: {
    rate: {
      type: Number,
      default: 0
    },
    totalEngagement: {
      type: Number,
      default: 0
    }
  },
  platformPostId: {
    type: String,
    required: true,
    index: true
  },
  publishedAt: {
    type: Date,
    required: true,
    index: true
  },
  isScheduled: {
    type: Boolean,
    default: false
  },
  scheduledFor: {
    type: Date
  },
  status: {
    type: String,
    enum: ['published', 'scheduled', 'failed', 'draft'],
    default: 'published'
  },
  tags: [String],
  location: {
    name: String,
    coordinates: {
      lat: Number,
      lng: Number
    }
  }
}, {
  timestamps: true
});

// Compound indexes for better query performance
socialMediaActivitySchema.index({ userId: 1, platform: 1, publishedAt: -1 });
socialMediaActivitySchema.index({ userId: 1, activityType: 1, publishedAt: -1 });
socialMediaActivitySchema.index({ platform: 1, publishedAt: -1 });
socialMediaActivitySchema.index({ 'metrics.likes': -1 });
socialMediaActivitySchema.index({ 'engagement.rate': -1 });

// Calculate engagement rate before saving
socialMediaActivitySchema.pre('save', function(next) {
  if (this.metrics && this.metrics.reach > 0) {
    this.engagement.totalEngagement = 
      this.metrics.likes + 
      this.metrics.comments + 
      this.metrics.shares + 
      this.metrics.saves;
    
    this.engagement.rate = (this.engagement.totalEngagement / this.metrics.reach) * 100;
  }
  next();
});

// Static method to get user's activity summary
socialMediaActivitySchema.statics.getUserActivitySummary = async function(userId, days = 30) {
  const startDate = new Date();
  startDate.setDate(startDate.getDate() - days);
  
  const pipeline = [
    {
      $match: {
        userId: new mongoose.Types.ObjectId(userId),
        publishedAt: { $gte: startDate }
      }
    },
    {
      $group: {
        _id: '$platform',
        totalPosts: { $sum: 1 },
        totalLikes: { $sum: '$metrics.likes' },
        totalComments: { $sum: '$metrics.comments' },
        totalShares: { $sum: '$metrics.shares' },
        totalViews: { $sum: '$metrics.views' },
        totalReach: { $sum: '$metrics.reach' },
        avgEngagementRate: { $avg: '$engagement.rate' }
      }
    }
  ];
  
  return await this.aggregate(pipeline);
};

// Static method to get trending content
socialMediaActivitySchema.statics.getTrendingContent = async function(userId, limit = 10) {
  return await this.find({ userId })
    .sort({ 'metrics.likes': -1, 'engagement.rate': -1 })
    .limit(limit)
    .select('platform activityType content.text metrics engagement publishedAt');
};

// Instance method to update metrics
socialMediaActivitySchema.methods.updateMetrics = function(newMetrics) {
  this.metrics = { ...this.metrics, ...newMetrics };
  return this.save();
};

module.exports = mongoose.model('SocialMediaActivity', socialMediaActivitySchema);






