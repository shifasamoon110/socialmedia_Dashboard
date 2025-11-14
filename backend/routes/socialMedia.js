const express = require('express');
const { body, validationResult } = require('express-validator');
const SocialMediaActivity = require('../models/SocialMediaActivity');
const { protect, requireSocialAccounts, requirePlatform } = require('../middleware/auth');

const router = express.Router();

// @desc    Get all social media activities for user
// @route   GET /api/social-media/activities
// @access  Private
router.get('/activities', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { 
      platform, 
      activityType, 
      page = 1, 
      limit = 20, 
      sortBy = 'publishedAt', 
      sortOrder = 'desc',
      startDate,
      endDate
    } = req.query;

    // Build query
    const query = { userId: req.user.id };
    
    if (platform && platform !== 'all') {
      query.platform = platform;
    }
    
    if (activityType) {
      query.activityType = activityType;
    }
    
    if (startDate || endDate) {
      query.publishedAt = {};
      if (startDate) query.publishedAt.$gte = new Date(startDate);
      if (endDate) query.publishedAt.$lte = new Date(endDate);
    }

    // Build sort object
    const sort = {};
    sort[sortBy] = sortOrder === 'desc' ? -1 : 1;

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const activities = await SocialMediaActivity.find(query)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit))
      .select('-userId')
      .lean();

    // Get total count for pagination
    const total = await SocialMediaActivity.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        activities,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / parseInt(limit)),
          totalItems: total,
          itemsPerPage: parseInt(limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get activity by ID
// @route   GET /api/social-media/activities/:id
// @access  Private
router.get('/activities/:id', protect, async (req, res, next) => {
  try {
    const activity = await SocialMediaActivity.findOne({
      _id: req.params.id,
      userId: req.user.id
    }).select('-userId');

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    res.status(200).json({
      success: true,
      data: activity
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Create new social media activity
// @route   POST /api/social-media/activities
// @access  Private
router.post('/activities', protect, requireSocialAccounts, [
  body('platform')
    .isIn(['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube'])
    .withMessage('Invalid platform'),
  body('activityType')
    .isIn(['post', 'story', 'reel', 'video', 'tweet', 'comment', 'like', 'share', 'follow', 'unfollow'])
    .withMessage('Invalid activity type'),
  body('content.text')
    .optional()
    .isLength({ max: 2000 })
    .withMessage('Content text cannot exceed 2000 characters'),
  body('platformPostId')
    .notEmpty()
    .withMessage('Platform post ID is required'),
  body('publishedAt')
    .isISO8601()
    .withMessage('Published date must be valid ISO 8601 format')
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
      activityType,
      content,
      metrics,
      platformPostId,
      publishedAt,
      isScheduled,
      scheduledFor,
      tags,
      location
    } = req.body;

    // Check if user has this platform connected
    const hasPlatform = req.user.socialMediaAccounts.some(
      account => account.platform === platform && account.isConnected
    );

    if (!hasPlatform) {
      return res.status(400).json({
        success: false,
        message: `${platform} account is not connected`
      });
    }

    // Check if activity already exists
    const existingActivity = await SocialMediaActivity.findOne({
      userId: req.user.id,
      platform,
      platformPostId
    });

    if (existingActivity) {
      return res.status(400).json({
        success: false,
        message: 'Activity already exists'
      });
    }

    // Create activity
    const activity = await SocialMediaActivity.create({
      userId: req.user.id,
      platform,
      activityType,
      content: content || {},
      metrics: metrics || {},
      platformPostId,
      publishedAt: new Date(publishedAt),
      isScheduled: isScheduled || false,
      scheduledFor: scheduledFor ? new Date(scheduledFor) : null,
      tags: tags || [],
      location: location || {}
    });

    res.status(201).json({
      success: true,
      message: 'Activity created successfully',
      data: activity
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update activity metrics
// @route   PUT /api/social-media/activities/:id/metrics
// @access  Private
router.put('/activities/:id/metrics', protect, [
  body('likes')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Likes must be a non-negative integer'),
  body('comments')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Comments must be a non-negative integer'),
  body('shares')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Shares must be a non-negative integer'),
  body('views')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Views must be a non-negative integer'),
  body('saves')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Saves must be a non-negative integer'),
  body('reach')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Reach must be a non-negative integer'),
  body('impressions')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Impressions must be a non-negative integer')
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

    const activity = await SocialMediaActivity.findOne({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    // Update metrics
    await activity.updateMetrics(req.body);

    res.status(200).json({
      success: true,
      message: 'Metrics updated successfully',
      data: activity
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get trending content
// @route   GET /api/social-media/trending
// @access  Private
router.get('/trending', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { limit = 10, platform } = req.query;
    
    let query = { userId: req.user.id };
    if (platform && platform !== 'all') {
      query.platform = platform;
    }

    const trendingContent = await SocialMediaActivity.getTrendingContent(
      req.user.id,
      parseInt(limit)
    );

    res.status(200).json({
      success: true,
      data: trendingContent
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get activity summary
// @route   GET /api/social-media/summary
// @access  Private
router.get('/summary', protect, requireSocialAccounts, async (req, res, next) => {
  try {
    const { days = 30, platform } = req.query;
    
    let matchQuery = { userId: req.user.id };
    if (platform && platform !== 'all') {
      matchQuery.platform = platform;
    }

    const summary = await SocialMediaActivity.getUserActivitySummary(
      req.user.id,
      parseInt(days)
    );

    res.status(200).json({
      success: true,
      data: {
        period: `${days} days`,
        platform: platform || 'all',
        summary
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete activity
// @route   DELETE /api/social-media/activities/:id
// @access  Private
router.delete('/activities/:id', protect, async (req, res, next) => {
  try {
    const activity = await SocialMediaActivity.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id
    });

    if (!activity) {
      return res.status(404).json({
        success: false,
        message: 'Activity not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Activity deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get platform-specific activities
// @route   GET /api/social-media/activities/platform/:platform
// @access  Private
router.get('/activities/platform/:platform', protect, (req, res, next) => {
  // Check if user has this platform connected
  const hasPlatform = req.user.socialMediaAccounts.some(
    account => account.platform === req.params.platform && account.isConnected
  );

  if (!hasPlatform) {
    return res.status(400).json({
      success: false,
      message: `${req.params.platform} account is not connected. Please connect your ${req.params.platform} account first.`
    });
  }

  next();
}, async (req, res, next) => {
  try {
    const { platform } = req.params;
    const { 
      page = 1, 
      limit = 20, 
      activityType,
      startDate,
      endDate
    } = req.query;

    // Build query
    const query = { 
      userId: req.user.id,
      platform 
    };
    
    if (activityType) {
      query.activityType = activityType;
    }
    
    if (startDate || endDate) {
      query.publishedAt = {};
      if (startDate) query.publishedAt.$gte = new Date(startDate);
      if (endDate) query.publishedAt.$lte = new Date(endDate);
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Execute query
    const activities = await SocialMediaActivity.find(query)
      .sort({ publishedAt: -1 })
      .skip(skip)
      .limit(parseInt(limit))
      .select('-userId')
      .lean();

    // Get total count
    const total = await SocialMediaActivity.countDocuments(query);

    res.status(200).json({
      success: true,
      data: {
        platform,
        activities,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(total / parseInt(limit)),
          totalItems: total,
          itemsPerPage: parseInt(limit)
        }
      }
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
