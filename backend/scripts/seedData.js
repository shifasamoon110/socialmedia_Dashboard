const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

// Import models
const User = require('../models/User');
const SocialMediaActivity = require('../models/SocialMediaActivity');
const Analytics = require('../models/Analytics');

// Sample data
const sampleUsers = [
  {
    email: 'demo@example.com',
    password: 'password123',
    displayName: 'Demo User',
    bio: 'Social media enthusiast and content creator',
    location: 'New York, NY',
    website: 'https://demouser.com',
    socialMediaAccounts: [
      {
        platform: 'instagram',
        username: 'demouser_ig',
        accessToken: 'demo_instagram_token',
        isConnected: true,
        connectedAt: new Date()
      },
      {
        platform: 'twitter',
        username: 'demouser_tw',
        accessToken: 'demo_twitter_token',
        isConnected: true,
        connectedAt: new Date()
      }
    ]
  }
];

const sampleActivities = [
  {
    platform: 'instagram',
    activityType: 'post',
    content: {
      text: 'Beautiful sunset from my rooftop! 🌅 #sunset #photography #nature',
      hashtags: ['sunset', 'photography', 'nature'],
      media: [{
        type: 'image',
        url: 'https://example.com/sunset.jpg',
        thumbnail: 'https://example.com/sunset_thumb.jpg'
      }]
    },
    metrics: {
      likes: 150,
      comments: 25,
      shares: 10,
      views: 500,
      reach: 450,
      impressions: 600
    },
    platformPostId: 'ig_post_001',
    publishedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
  },
  {
    platform: 'twitter',
    activityType: 'tweet',
    content: {
      text: 'Just launched my new project! Excited to share it with everyone 🚀 #launch #startup',
      hashtags: ['launch', 'startup'],
      mentions: ['@startup', '@tech']
    },
    metrics: {
      likes: 75,
      comments: 15,
      shares: 8,
      views: 300,
      reach: 280,
      impressions: 350
    },
    platformPostId: 'tw_tweet_001',
    publishedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000) // 1 day ago
  },
  {
    platform: 'instagram',
    activityType: 'story',
    content: {
      text: 'Behind the scenes of my latest shoot 📸',
      media: [{
        type: 'video',
        url: 'https://example.com/story.mp4',
        thumbnail: 'https://example.com/story_thumb.jpg'
      }]
    },
    metrics: {
      likes: 45,
      comments: 8,
      shares: 3,
      views: 200,
      reach: 180,
      impressions: 220
    },
    platformPostId: 'ig_story_001',
    publishedAt: new Date(Date.now() - 6 * 60 * 60 * 1000) // 6 hours ago
  }
];

const sampleAnalytics = [
  {
    platform: 'instagram',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    period: 'daily',
    metrics: {
      followers: {
        current: 1250,
        change: 25,
        changePercent: 2.04
      },
      engagement: {
        rate: 4.2,
        total: 180,
        likes: 150,
        comments: 25,
        shares: 5
      },
      reach: {
        total: 450,
        unique: 420,
        impressions: 600
      }
    }
  },
  {
    platform: 'twitter',
    date: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    period: 'daily',
    metrics: {
      followers: {
        current: 850,
        change: 15,
        changePercent: 1.8
      },
      engagement: {
        rate: 3.8,
        total: 98,
        likes: 75,
        comments: 15,
        shares: 8
      },
      reach: {
        total: 280,
        unique: 260,
        impressions: 350
      }
    }
  }
];

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/social-media-dashboard');
    console.log('✅ Connected to MongoDB');
  } catch (error) {
    console.error('❌ MongoDB connection error:', error);
    process.exit(1);
  }
};

// Clear existing data
const clearData = async () => {
  try {
    await User.deleteMany({});
    await SocialMediaActivity.deleteMany({});
    await Analytics.deleteMany({});
    console.log('🗑️  Cleared existing data');
  } catch (error) {
    console.error('❌ Error clearing data:', error);
  }
};

// Seed users
const seedUsers = async () => {
  try {
    for (const userData of sampleUsers) {
      const user = new User(userData);
      await user.save();
      console.log(`👤 Created user: ${user.email}`);
    }
  } catch (error) {
    console.error('❌ Error seeding users:', error);
  }
};

// Seed activities
const seedActivities = async () => {
  try {
    const user = await User.findOne({ email: 'demo@example.com' });
    if (!user) {
      console.log('❌ Demo user not found');
      return;
    }

    for (const activityData of sampleActivities) {
      const activity = new SocialMediaActivity({
        ...activityData,
        userId: user._id
      });
      await activity.save();
      console.log(`📱 Created activity: ${activity.platform} ${activity.activityType}`);
    }
  } catch (error) {
    console.error('❌ Error seeding activities:', error);
  }
};

// Seed analytics
const seedAnalytics = async () => {
  try {
    const user = await User.findOne({ email: 'demo@example.com' });
    if (!user) {
      console.log('❌ Demo user not found');
      return;
    }

    for (const analyticsData of sampleAnalytics) {
      const analytics = new Analytics({
        ...analyticsData,
        userId: user._id
      });
      await analytics.save();
      console.log(`📊 Created analytics: ${analytics.platform} ${analytics.period}`);
    }
  } catch (error) {
    console.error('❌ Error seeding analytics:', error);
  }
};

// Main seed function
const seedDatabase = async () => {
  try {
    console.log('🌱 Starting database seeding...');
    
    await connectDB();
    await clearData();
    await seedUsers();
    await seedActivities();
    await seedAnalytics();
    
    console.log('✅ Database seeding completed successfully!');
    console.log('\n📋 Demo Account:');
    console.log('Email: demo@example.com');
    console.log('Password: password123');
    console.log('\n🔗 Test the API:');
    console.log('POST http://localhost:5000/api/auth/login');
    console.log('Body: { "email": "demo@example.com", "password": "password123" }');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

// Run seeding
if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };






