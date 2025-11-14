const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
    select: false // Don't include password in queries by default
  },
  displayName: {
    type: String,
    required: [true, 'Display name is required'],
    trim: true,
    maxlength: [50, 'Display name cannot exceed 50 characters']
  },
  bio: {
    type: String,
    maxlength: [500, 'Bio cannot exceed 500 characters'],
    default: ''
  },
  location: {
    type: String,
    maxlength: [100, 'Location cannot exceed 100 characters'],
    default: ''
  },
  website: {
    type: String,
    maxlength: [200, 'Website URL cannot exceed 200 characters'],
    default: ''
  },
  avatar: {
    type: String,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  },
  lastLogin: {
    type: Date,
    default: Date.now
  },
  socialMediaAccounts: [{
    platform: {
      type: String,
      enum: ['instagram', 'twitter', 'facebook', 'tiktok', 'linkedin', 'youtube'],
      required: true
    },
    username: {
      type: String,
      required: true
    },
    accessToken: {
      type: String,
      required: true
    },
    refreshToken: {
      type: String,
      default: ''
    },
    isConnected: {
      type: Boolean,
      default: true
    },
    connectedAt: {
      type: Date,
      default: Date.now
    }
  }],
  preferences: {
    theme: {
      type: String,
      enum: ['light', 'dark', 'auto'],
      default: 'auto'
    },
    notifications: {
      email: {
        type: Boolean,
        default: true
      },
      push: {
        type: Boolean,
        default: true
      },
      weeklyReport: {
        type: Boolean,
        default: true
      }
    }
  }
}, {
  timestamps: true
});

// Index for better query performance
userSchema.index({ email: 1 });
userSchema.index({ 'socialMediaAccounts.platform': 1 });

// Hash password before saving
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    const salt = await bcrypt.genSalt(12);
    this.password = await bcrypt.hash(this.password, salt);
    next();
  } catch (error) {
    next(error);
  }
});

// Compare password method
userSchema.methods.comparePassword = async function(candidatePassword) {
  return await bcrypt.compare(candidatePassword, this.password);
};

// Update last login
userSchema.methods.updateLastLogin = function() {
  this.lastLogin = new Date();
  return this.save();
};

// Add social media account
userSchema.methods.addSocialMediaAccount = function(platform, username, accessToken, refreshToken = '') {
  // Remove existing account for the same platform
  this.socialMediaAccounts = this.socialMediaAccounts.filter(
    account => account.platform !== platform
  );
  
  // Add new account
  this.socialMediaAccounts.push({
    platform,
    username,
    accessToken,
    refreshToken,
    isConnected: true,
    connectedAt: new Date()
  });
  
  return this.save();
};

// Remove social media account
userSchema.methods.removeSocialMediaAccount = function(platform) {
  this.socialMediaAccounts = this.socialMediaAccounts.filter(
    account => account.platform !== platform
  );
  return this.save();
};

// Get connected platforms
userSchema.methods.getConnectedPlatforms = function() {
  return this.socialMediaAccounts
    .filter(account => account.isConnected)
    .map(account => account.platform);
};

module.exports = mongoose.model('User', userSchema);






