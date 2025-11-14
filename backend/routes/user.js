const express = require('express');
const { body, validationResult } = require('express-validator');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// @desc    Get user dashboard data
// @route   GET /api/user/dashboard
// @access  Private
router.get('/dashboard', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id)
      .populate('socialMediaAccounts')
      .select('-password');

    // Get connected platforms
    const connectedPlatforms = user.getConnectedPlatforms();

    res.status(200).json({
      success: true,
      data: {
        user: {
          id: user._id,
          displayName: user.displayName,
          email: user.email,
          avatar: user.avatar,
          bio: user.bio,
          location: user.location,
          website: user.website,
          preferences: user.preferences,
          lastLogin: user.lastLogin
        },
        socialMediaAccounts: user.socialMediaAccounts.filter(account => account.isConnected),
        connectedPlatforms,
        totalConnectedAccounts: connectedPlatforms.length
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Connect social media account
// @route   POST /api/user/social-accounts
// @access  Private
router.post('/social-accounts', protect, [
  body('platform')
    .isIn(['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube'])
    .withMessage('Invalid platform'),
  body('username')
    .trim()
    .notEmpty()
    .withMessage('Username is required'),
  body('accessToken')
    .notEmpty()
    .withMessage('Access token is required')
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

    const { platform, username, accessToken, refreshToken } = req.body;

    // Add social media account
    await req.user.addSocialMediaAccount(platform, username, accessToken, refreshToken);

    res.status(200).json({
      success: true,
      message: `${platform} account connected successfully`,
      data: {
        platform,
        username,
        connectedAt: new Date()
      }
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Disconnect social media account
// @route   DELETE /api/user/social-accounts/:platform
// @access  Private
router.delete('/social-accounts/:platform', protect, async (req, res, next) => {
  try {
    const { platform } = req.params;

    // Check if platform is valid
    const validPlatforms = ['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube'];
    if (!validPlatforms.includes(platform)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid platform'
      });
    }

    // Check if account exists
    const hasAccount = req.user.socialMediaAccounts.some(
      account => account.platform === platform
    );

    if (!hasAccount) {
      return res.status(404).json({
        success: false,
        message: `${platform} account not found`
      });
    }

    // Remove social media account
    await req.user.removeSocialMediaAccount(platform);

    res.status(200).json({
      success: true,
      message: `${platform} account disconnected successfully`
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Update user preferences
// @route   PUT /api/user/preferences
// @access  Private
router.put('/preferences', protect, [
  body('theme')
    .optional()
    .isIn(['light', 'dark', 'auto'])
    .withMessage('Theme must be light, dark, or auto'),
  body('notifications.email')
    .optional()
    .isBoolean()
    .withMessage('Email notifications must be boolean'),
  body('notifications.push')
    .optional()
    .isBoolean()
    .withMessage('Push notifications must be boolean'),
  body('notifications.weeklyReport')
    .optional()
    .isBoolean()
    .withMessage('Weekly report must be boolean')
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

    const { theme, notifications } = req.body;
    const updateData = {};

    if (theme) {
      updateData['preferences.theme'] = theme;
    }

    if (notifications) {
      if (notifications.email !== undefined) {
        updateData['preferences.notifications.email'] = notifications.email;
      }
      if (notifications.push !== undefined) {
        updateData['preferences.notifications.push'] = notifications.push;
      }
      if (notifications.weeklyReport !== undefined) {
        updateData['preferences.notifications.weeklyReport'] = notifications.weeklyReport;
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { $set: updateData },
      { new: true, runValidators: true }
    ).select('-password');

    res.status(200).json({
      success: true,
      message: 'Preferences updated successfully',
      preferences: user.preferences
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Get user statistics
// @route   GET /api/user/stats
// @access  Private
router.get('/stats', protect, async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    
    const stats = {
      totalAccounts: user.socialMediaAccounts.length,
      connectedAccounts: user.socialMediaAccounts.filter(account => account.isConnected).length,
      accountBreakdown: user.socialMediaAccounts.reduce((acc, account) => {
        acc[account.platform] = {
          connected: account.isConnected,
          username: account.username,
          connectedAt: account.connectedAt
        };
        return acc;
      }, {}),
      memberSince: user.createdAt,
      lastLogin: user.lastLogin
    };

    res.status(200).json({
      success: true,
      data: stats
    });
  } catch (error) {
    next(error);
  }
});

// @desc    Delete user account
// @route   DELETE /api/user/account
// @access  Private
router.delete('/account', protect, [
  body('password')
    .notEmpty()
    .withMessage('Password is required to delete account')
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

    const { password } = req.body;

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');

    // Verify password
    const isMatch = await user.comparePassword(password);
    
    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: 'Password is incorrect'
      });
    }

    // Deactivate account instead of deleting
    user.isActive = false;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Account deactivated successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;






