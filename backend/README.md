# Social Media Dashboard Backend API

A comprehensive Node.js/Express/MongoDB backend for the Social Media Dashboard that handles user authentication, social media account management, activity tracking, and analytics.

## 🚀 Features

### Authentication & User Management
- **JWT-based authentication** with secure token handling
- **User registration and login** with email/password
- **Profile management** with bio, location, website
- **Social media account connection** (Instagram, Twitter, Facebook, TikTok, LinkedIn, YouTube)
- **User preferences** (theme, notifications)
- **Account deactivation** (soft delete)

### Social Media Integration
- **Activity tracking** across multiple platforms
- **Content management** (posts, stories, reels, videos)
- **Metrics tracking** (likes, comments, shares, views, reach)
- **Engagement analytics** with real-time calculations
- **Platform-specific data** handling

### Analytics & Reporting
- **Comprehensive analytics** with multiple time periods
- **Platform comparison** and performance metrics
- **Growth tracking** and trend analysis
- **Content performance** insights
- **Engagement analytics** with detailed breakdowns
- **Best posting times** analysis

### Security & Performance
- **Rate limiting** to prevent abuse
- **Input validation** with express-validator
- **CORS configuration** for frontend integration
- **Helmet security** headers
- **Compression** for better performance
- **Error handling** with detailed logging

## 🛠 Tech Stack

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database with Mongoose ODM
- **JWT** - Authentication tokens
- **bcryptjs** - Password hashing
- **express-validator** - Input validation
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security headers
- **Morgan** - HTTP request logging
- **Compression** - Response compression

## 📦 Installation

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp env.example .env
   ```
   
   Update `.env` with your configuration:
   ```env
   PORT=5000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/social-media-dashboard
   JWT_SECRET=your-super-secret-jwt-key-here
   JWT_EXPIRE=7d
   FRONTEND_URL=http://localhost:3001
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start MongoDB**
   ```bash
   # Local MongoDB
   mongod
   
   # Or use MongoDB Atlas (cloud)
   # Update MONGODB_URI in .env
   ```

5. **Start the server**
   ```bash
   # Development
   npm run dev
   
   # Production
   npm start
   ```

## 🏗 Project Structure

```
backend/
├── models/                 # Database models
│   ├── User.js            # User model with social accounts
│   ├── SocialMediaActivity.js  # Activity tracking
│   └── Analytics.js       # Analytics and metrics
├── routes/                 # API routes
│   ├── auth.js           # Authentication routes
│   ├── user.js           # User management
│   ├── socialMedia.js    # Social media activities
│   └── analytics.js      # Analytics and reporting
├── middleware/            # Custom middleware
│   ├── auth.js           # Authentication middleware
│   ├── errorHandler.js   # Error handling
│   └── notFound.js       # 404 handler
├── server.js              # Main server file
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/password` - Change password

### User Management
- `GET /api/user/dashboard` - Dashboard data
- `POST /api/user/social-accounts` - Connect social account
- `DELETE /api/user/social-accounts/:platform` - Disconnect account
- `PUT /api/user/preferences` - Update preferences
- `GET /api/user/stats` - User statistics
- `DELETE /api/user/account` - Delete account

### Social Media Activities
- `GET /api/social-media/activities` - Get all activities
- `GET /api/social-media/activities/:id` - Get specific activity
- `POST /api/social-media/activities` - Create activity
- `PUT /api/social-media/activities/:id/metrics` - Update metrics
- `GET /api/social-media/trending` - Get trending content
- `GET /api/social-media/summary` - Activity summary
- `DELETE /api/social-media/activities/:id` - Delete activity
- `GET /api/social-media/activities/platform/:platform` - Platform-specific activities

### Analytics
- `GET /api/analytics/overview` - Analytics overview
- `GET /api/analytics/platform/:platform` - Platform analytics
- `GET /api/analytics/growth` - Growth trends
- `GET /api/analytics/engagement` - Engagement analytics
- `GET /api/analytics/content` - Content performance
- `POST /api/analytics` - Create analytics record
- `GET /api/analytics/dashboard` - Dashboard analytics

## 🔐 Authentication

All protected routes require a JWT token in the Authorization header:

```javascript
// Include in request headers
{
  "Authorization": "Bearer your-jwt-token-here"
}
```

## 📊 Data Models

### User Model
```javascript
{
  email: String,
  password: String (hashed),
  displayName: String,
  bio: String,
  location: String,
  website: String,
  avatar: String,
  socialMediaAccounts: [{
    platform: String,
    username: String,
    accessToken: String,
    refreshToken: String,
    isConnected: Boolean,
    connectedAt: Date
  }],
  preferences: {
    theme: String,
    notifications: {
      email: Boolean,
      push: Boolean,
      weeklyReport: Boolean
    }
  }
}
```

### Social Media Activity Model
```javascript
{
  userId: ObjectId,
  platform: String,
  activityType: String,
  content: {
    text: String,
    media: [Object],
    hashtags: [String],
    mentions: [String]
  },
  metrics: {
    likes: Number,
    comments: Number,
    shares: Number,
    views: Number,
    reach: Number,
    impressions: Number
  },
  engagement: {
    rate: Number,
    totalEngagement: Number
  },
  publishedAt: Date
}
```

## 🚀 Usage Examples

### Register User
```javascript
POST /api/auth/register
{
  "email": "user@example.com",
  "password": "password123",
  "displayName": "John Doe",
  "bio": "Social media enthusiast"
}
```

### Connect Social Account
```javascript
POST /api/user/social-accounts
{
  "platform": "instagram",
  "username": "johndoe",
  "accessToken": "instagram-access-token"
}
```

### Create Activity
```javascript
POST /api/social-media/activities
{
  "platform": "instagram",
  "activityType": "post",
  "content": {
    "text": "Check out this amazing sunset! 🌅",
    "hashtags": ["sunset", "photography", "nature"]
  },
  "metrics": {
    "likes": 150,
    "comments": 25,
    "shares": 10,
    "views": 500
  },
  "platformPostId": "instagram-post-id",
  "publishedAt": "2024-01-15T10:30:00Z"
}
```

### Get Analytics
```javascript
GET /api/analytics/overview?days=30&platform=instagram
```

## 🔧 Configuration

### Environment Variables
- `PORT` - Server port (default: 5000)
- `NODE_ENV` - Environment (development/production)
- `MONGODB_URI` - MongoDB connection string
- `JWT_SECRET` - JWT signing secret
- `JWT_EXPIRE` - Token expiration time
- `FRONTEND_URL` - Frontend URL for CORS
- `RATE_LIMIT_WINDOW_MS` - Rate limit window
- `RATE_LIMIT_MAX_REQUESTS` - Max requests per window

### MongoDB Setup
```bash
# Local MongoDB
mongod --dbpath /path/to/your/db

# MongoDB Atlas (recommended for production)
# 1. Create cluster at https://cloud.mongodb.com
# 2. Get connection string
# 3. Update MONGODB_URI in .env
```

## 🧪 Testing

```bash
# Run tests
npm test

# Run with coverage
npm run test:coverage
```

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Use MongoDB Atlas for database
3. Set strong JWT_SECRET
4. Configure CORS for production domain
5. Use PM2 for process management

### PM2 Configuration
```bash
npm install -g pm2
pm2 start server.js --name "social-dashboard-api"
pm2 save
pm2 startup
```

## 📈 Performance

- **Database indexing** for optimal query performance
- **Pagination** for large datasets
- **Compression** for response optimization
- **Rate limiting** to prevent abuse
- **Connection pooling** for MongoDB

## 🔒 Security

- **JWT authentication** with secure tokens
- **Password hashing** with bcrypt
- **Input validation** and sanitization
- **Rate limiting** to prevent attacks
- **CORS configuration** for cross-origin requests
- **Helmet security** headers

## 🤝 Integration with Frontend

The backend is designed to work seamlessly with the React frontend:

1. **CORS configured** for `http://localhost:3001`
2. **JWT tokens** for authentication
3. **RESTful API** design
4. **Error handling** with consistent responses
5. **Real-time data** support

## 📝 API Response Format

```javascript
// Success Response
{
  "success": true,
  "data": { ... },
  "message": "Operation successful"
}

// Error Response
{
  "success": false,
  "message": "Error description",
  "errors": [ ... ]
}
```

## 🆘 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Check MongoDB is running
   - Verify MONGODB_URI in .env
   - Check network connectivity

2. **JWT Token Errors**
   - Verify JWT_SECRET is set
   - Check token expiration
   - Ensure proper Authorization header

3. **CORS Issues**
   - Update FRONTEND_URL in .env
   - Check CORS configuration
   - Verify frontend URL

4. **Rate Limiting**
   - Adjust RATE_LIMIT settings
   - Check request frequency
   - Implement proper error handling

## 📞 Support

For issues and questions:
1. Check the logs for error details
2. Verify environment configuration
3. Test API endpoints with Postman/curl
4. Check MongoDB connection and data

---

**Built with ❤️ using Node.js, Express, and MongoDB for the Social Media Dashboard.**






