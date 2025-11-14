const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Protect routes - verify JWT token
const protect = async (req, res, next) => {
  try {
    let token;

    // Check for token in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Access denied. No token provided.'
      });
    }

    try {
      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user from database
      const user = await User.findById(decoded.id).select('-password');
      
      if (!user) {
        return res.status(401).json({
          success: false,
          message: 'Token is valid but user no longer exists.'
        });
      }

      if (!user.isActive) {
        return res.status(401).json({
          success: false,
          message: 'Account has been deactivated.'
        });
      }

      // Add user to request object
      req.user = user;
      next();
    } catch (error) {
      return res.status(401).json({
        success: false,
        message: 'Invalid token.'
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: 'Server error during authentication.'
    });
  }
};

// Optional auth - doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        
        if (user && user.isActive) {
          req.user = user;
        }
      } catch (error) {
        // Token is invalid, but we don't fail the request
        console.log('Optional auth: Invalid token');
      }
    }

    next();
  } catch (error) {
    next();
  }
};

// Check if user has connected social media accounts
const requireSocialAccounts = (req, res, next) => {
  if (!req.user.socialMediaAccounts || req.user.socialMediaAccounts.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No social media accounts connected. Please connect at least one account.'
    });
  }

  const connectedAccounts = req.user.socialMediaAccounts.filter(account => account.isConnected);
  
  if (connectedAccounts.length === 0) {
    return res.status(400).json({
      success: false,
      message: 'No active social media accounts. Please reconnect your accounts.'
    });
  }

  next();
};

// Check if user has specific platform connected
const requirePlatform = (platform) => {
  return (req, res, next) => {
    const hasPlatform = req.user.socialMediaAccounts.some(
      account => account.platform === platform && account.isConnected
    );

    if (!hasPlatform) {
      return res.status(400).json({
        success: false,
        message: `${platform} account is not connected. Please connect your ${platform} account first.`
      });
    }

    next();
  };
};

// Generate JWT token
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// Send token response
const sendTokenResponse = (user, statusCode, res) => {
  const token = generateToken(user._id);

  const options = {
    expires: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict'
  };

  res.status(statusCode)
    .cookie('token', token, options)
    .json({
      success: true,
      token,
      user: {
        id: user._id,
        email: user.email,
        displayName: user.displayName,
        bio: user.bio,
        location: user.location,
        website: user.website,
        avatar: user.avatar,
        socialMediaAccounts: user.socialMediaAccounts,
        preferences: user.preferences,
        lastLogin: user.lastLogin
      }
    });
};

module.exports = {
  protect,
  optionalAuth,
  requireSocialAccounts,
  requirePlatform,
  generateToken,
  sendTokenResponse
};






