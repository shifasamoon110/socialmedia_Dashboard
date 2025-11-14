# Firebase Setup Instructions

## 🔥 Firebase Configuration Required

To enable authentication in your Social Media Dashboard, you need to set up Firebase:

### Step 1: Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project" or use existing project
3. Follow the setup wizard

### Step 2: Enable Authentication
1. In Firebase Console, go to "Authentication"
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Enable "Email/Password" provider
5. Click "Save"

### Step 3: Get Configuration
1. Go to Project Settings (gear icon)
2. Scroll down to "Your apps"
3. Click "Web" icon (</>) to add web app
4. Register your app with a nickname
5. Copy the configuration object

### Step 4: Create .env File
Create a `.env` file in your project root with:

```env
VITE_FIREBASE_API_KEY=your-actual-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-actual-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-actual-sender-id
VITE_FIREBASE_APP_ID=your-actual-app-id
```

### Step 5: Test Authentication
1. Start your dev server: `npm run dev`
2. Go to http://localhost:3001/
3. Try signing up with a test email
4. Check Firebase Console > Authentication > Users to see the new user

## 🔒 Security Notes
- Never commit `.env` file to version control
- Use different Firebase projects for development/production
- Configure Firebase Security Rules for Firestore (if using)

## 🚨 Current Status
- ✅ Firebase config file ready (`src/config/firebase.js`)
- ✅ Authentication context implemented
- ✅ Login/Signup forms working
- ⚠️ **Action Required**: Add your Firebase config to `.env` file







