const express = require('express');
const { body, validationResult } = require('express-validator');
const Analytics = require('../models/Analytics');
const SocialMediaActivity = require('../models/SocialMediaActivity');
const { protect, requireSocialAccounts } = require('../middleware/auth');

const router = express.Router();

// @desc    Get user analytics overview
// @route   GET /api/analytics/overview
// @access  Private
router.get('/overview', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { days = 30, platform = 'all' } = req.query;

    // Get analytics summary
    const analyticsSummary = await Analytics.getUserAnalytics(
      req.user.id,
      platform,
      parseInt(days)
    );

    // Get activity summary
    const activitySummary = await SocialMediaActivity.getUserActivitySummary(
      req.user.id,
      parseInt(days)
    );

    // Get platform comparison
    const platformComparison = await Analytics.getPlatformComparison(
      req.user.id,
      parseInt(days)
    );

    res.status(200).json({
      success: true,
      data: {
        period: `${days} days`,
        platform: platform,
        analytics: analyticsSummary[0] || {},
        activity: activitySummary,
        platformComparison
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get analytics for specific platform
// @route   GET /api/analytics/platform/:platform
// @access  Private
router.get('/platform/:platform', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { platform } = req.params;
    const { days = 30 } = req.query;

    // Validate platform
    const validPlatforms = ['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube'];
    if (!validPlatforms.includes(platform)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid platform'
      });
    }

    // Get platform analytics
    const analytics = await Analytics.getUserAnalytics(
      req.user.id,
      platform,
      parseInt(days)
    );

    // Get platform activities
    const activities = await SocialMediaActivity.find({
      userId: req.user.id,
      platform,
      publishedAt: {
        $gte: new Date(Date.now() - parseInt(days) * 24 * 60 * 60 * 1000)
      }
    })
    .sort({ publishedAt: -1 })
    .select('activityType content metrics engagement publishedAt')
    .limit(50);

    res.status(200).json({
      success: true,
      data: {
        platform,
        period: `${days} days`,
        analytics: analytics[0] || {},
        recentActivities: activities
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get growth trends
// @route   GET /api/analytics/growth
// @access  Private
router.get('/growth', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { days = 30, platform = 'all' } = req.query;

    // Get growth trends
    const growthTrends = await Analytics.getGrowthTrends(
      req.user.id,
      platform,
      parseInt(days)
    );

    res.status(200).json({
      success: true,
      data: {
        period: `${days} days`,
        platform: platform,
        trends: growthTrends
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get engagement analytics
// @route   GET /api/analytics/engagement
// @access  Private
router.get('/engagement', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { days = 30, platform = 'all' } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    // Build match query
    let matchQuery = {
      userId: req.user.id,
      publishedAt: { $gte: startDate }
    };

    if (platform !== 'all') {
      matchQuery.platform = platform;
    }

    // Get engagement metrics
    const engagementMetrics = await SocialMediaActivity.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: null,
          totalPosts: { $sum: 1 },
          avgEngagementRate: { $avg: '$engagement.rate' },
          totalLikes: { $sum: '$metrics.likes' },
          totalComments: { $sum: '$metrics.comments' },
          totalShares: { $sum: '$metrics.shares' },
          totalViews: { $sum: '$metrics.views' },
          totalReach: { $sum: '$metrics.reach' },
          avgReach: { $avg: '$metrics.reach' }
        }
      }
    ]);

    // Get top performing posts
    const topPosts = await SocialMediaActivity.find(matchQuery)
      .sort({ 'engagement.rate': -1, 'metrics.likes': -1 })
      .limit(10)
      .select('platform activityType content.text metrics engagement publishedAt')
      .lean();

    // Get engagement by platform
    const engagementByPlatform = await SocialMediaActivity.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$platform',
          avgEngagementRate: { $avg: '$engagement.rate' },
          totalPosts: { $sum: 1 },
          totalLikes: { $sum: '$metrics.likes' },
          totalComments: { $sum: '$metrics.comments' },
          totalShares: { $sum: '$metrics.shares' }
        }
      },
      { $sort: { avgEngagementRate: -1 } }
    ]);

    res.status(200).json({
      success: true,
      data: {
        period: `${days} days`,
        platform: platform,
        metrics: engagementMetrics[0] || {},
        topPosts,
        engagementByPlatform
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get content performance
// @route   GET /api/analytics/content
// @access  Private
router.get('/content', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { days = 30, platform = 'all' } = req.query;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(days));

    // Build match query
    let matchQuery = {
      userId: req.user.id,
      publishedAt: { $gte: startDate }
    };

    if (platform !== 'all') {
      matchQuery.platform = platform;
    }

    // Get content type performance
    const contentTypePerformance = await SocialMediaActivity.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: '$activityType',
          count: { $sum: 1 },
          avgEngagementRate: { $avg: '$engagement.rate' },
          avgLikes: { $avg: '$metrics.likes' },
          avgComments: { $avg: '$metrics.comments' },
          avgShares: { $avg: '$metrics.shares' },
          avgViews: { $avg: '$metrics.views' }
        }
      },
      { $sort: { avgEngagementRate: -1 } }
    ]);

    // Get hashtag performance
    const hashtagPerformance = await SocialMediaActivity.aggregate([
      { $match: { ...matchQuery, 'content.hashtags': { $exists: true, $ne: [] } } },
      { $unwind: '$content.hashtags' },
      {
        $group: {
          _id: '$content.hashtags',
          count: { $sum: 1 },
          avgEngagementRate: { $avg: '$engagement.rate' },
          totalLikes: { $sum: '$metrics.likes' },
          totalReach: { $sum: '$metrics.reach' }
        }
      },
      { $sort: { avgEngagementRate: -1 } },
      { $limit: 20 }
    ]);

    // Get best posting times
    const bestPostingTimes = await SocialMediaActivity.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            hour: { $hour: '$publishedAt' },
            dayOfWeek: { $dayOfWeek: '$publishedAt' }
          },
          count: { $sum: 1 },
          avgEngagementRate: { $avg: '$engagement.rate' },
          avgLikes: { $avg: '$metrics.likes' }
        }
      },
      { $sort: { avgEngagementRate: -1 } },
      { $limit: 20 }
    ]);

    res.status(200).json({
      success: true,
      data: {
        period: `${days} days`,
        platform: platform,
        contentTypePerformance,
        hashtagPerformance,
        bestPostingTimes
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create analytics record
// @route   POST /api/analytics
// @access  Private
router.post('/', protect, requireSocialAccounts, [
  body('platform')
    .isIn(['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube', 'all'])
    .withMessage('Invalid platform'),
  body('date')
    .isISO8601()
    .withMessage('Date must be valid ISO 8601 format'),
  body('period')
    .isIn(['daily', 'weekly', 'monthly'])
    .withMessage('Period must be daily, weekly, or monthly')
], async (req, res, next) => {
  try {
    // Check for validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        message: 'Validation failed',
        errors: errors.array()
      });
    }

    const {
      platform,
      date,
      period,
      metrics,
      growth,
      comparison
    } = req.body;

    // Check if analytics record already exists
    const existingRecord = await Analytics.findOne({
      userId: req.user.id,
      platform,
      date: new Date(date),
      period
    });

    if (existingRecord) {
      return res.status(400).json({
        success: false,
        message: 'Analytics record already exists for this date and period'
      });
    }

    // Create analytics record
    const analytics = await Analytics.create({
      userId: req.user.id,
      platform,
      date: new Date(date),
      period,
      metrics: metrics || {},
      growth: growth || {},
      comparison: comparison || {}
    });

    res.status(201).json({
      success: true,
      message: 'Analytics record created successfully',
      data: analytics
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get analytics dashboard data
// @route   GET /api/analytics/dashboard
// @access  Private
router.get('/dashboard', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { days = 30 } = req.query;

    // Get overview analytics
    const overview = await Analytics.getUserAnalytics(req.user.id, 'all', parseInt(days));

    // Get platform comparison
    const platformComparison = await Analytics.getPlatformComparison(req.user.id, parseInt(days));

    // Get growth trends
    const growthTrends = await Analytics.getGrowthTrends(req.user.id, 'all', parseInt(days));

    // Get recent activities
    const recentActivities = await SocialMediaActivity.find({
      userId: req.user.id,
      publishedAt: {
        $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // Last 7 days
      }
    })
    .sort({ publishedAt: -1 })
    .limit(10)
    .select('platform activityType content.text metrics engagement publishedAt')
    .lean();

    // Get top performing content
    const topContent = await SocialMediaActivity.getTrendingContent(req.user.id, 5);

    res.status(200).json({
      success: true,
      data: {
        period: `${days} days`,
        overview: overview[0] || {},
        platformComparison,
        growthTrends: growthTrends.slice(-7), // Last 7 data points
        recentActivities,
        topContent
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;






