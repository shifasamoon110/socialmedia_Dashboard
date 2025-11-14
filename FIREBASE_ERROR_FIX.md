# 🔥 Firebase Authentication Error Fix

## ❌ **Error You're Seeing:**
```
Firebase: Error (auth/api-key-not-valid.-please-pass-a-valid-api-key.).
```

## 🔍 **Why This Happens:**
Your project is using placeholder Firebase configuration values instead of real ones.

## ✅ **Step-by-Step Fix:**

### **Step 1: Create Firebase Project**
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Create a project"
3. Enter project name: "Social Media Dashboard"
4. Enable Google Analytics (optional)
5. Click "Create project"

### **Step 2: Enable Authentication**
1. In Firebase Console, click "Authentication" in left sidebar
2. Click "Get started"
3. Go to "Sign-in method" tab
4. Click "Email/Password"
5. Toggle "Enable" to ON
6. Click "Save"

### **Step 3: Get Your Firebase Config**
1. Click the gear icon (⚙️) → "Project settings"
2. Scroll down to "Your apps" section
3. Click the web icon `</>` to add web app
4. Enter app nickname: "social-media-dashboard"
5. Click "Register app"
6. **Copy the config object** that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyC...", // ← Copy this value
  authDomain: "your-project.firebaseapp.com", // ← Copy this value
  projectId: "your-project-id", // ← Copy this value
  storageBucket: "your-project.appspot.com", // ← Copy this value
  messagingSenderId: "123456789", // ← Copy this value
  appId: "1:123456789:web:abcdef..." // ← Copy this value
};
```

### **Step 4: Create .env File**
Create a file named `.env` in your project root directory (same level as package.json) with this content:

```env
VITE_FIREBASE_API_KEY=AIzaSyC_your_actual_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-actual-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
VITE_FIREBASE_APP_ID=1:123456789:web:abcdef123456
```

**Replace the values with your actual Firebase config values!**

### **Step 5: Restart Development Server**
1. Stop your current dev server (Ctrl+C)
2. Run: `npm run dev`
3. Go to http://localhost:3001/
4. Try signing up with a test email

## 🧪 **Test Authentication:**
1. Go to http://localhost:3001/
2. Click "Sign up here"
3. Enter test email: `test@example.com`
4. Enter password: `password123`
5. Click "Create Account"
6. Check Firebase Console → Authentication → Users to see the new user

## 🚨 **Important Notes:**

### **File Structure:**
```
Socialmedia/
├── .env                 ← Create this file
├── package.json
├── src/
└── ...
```

### **Environment Variables:**
- Must start with `VITE_` for Vite to recognize them
- No spaces around the `=` sign
- No quotes around the values

### **Security:**
- Never commit `.env` file to git
- Add `.env` to your `.gitignore` file
- Use different Firebase projects for development/production

## 🔧 **If Still Having Issues:**

### **Check Your .env File:**
```bash
# Make sure it's in the root directory
ls -la .env

# Check if values are correct
cat .env
```

### **Verify Firebase Console:**
1. Go to Authentication → Users
2. You should see test users there
3. If not, check the browser console for other errors

### **Common Mistakes:**
- ❌ Wrong file location (should be in root, not in src/)
- ❌ Missing `VITE_` prefix
- ❌ Spaces around `=` sign
- ❌ Using old/incorrect API key
- ❌ Forgetting to restart dev server

## ✅ **Expected Result:**
After following these steps, you should be able to:
- Sign up with any email/password
- Login with created credentials
- See user data in Firebase Console
- Access the dashboard after login

## 🆘 **Still Need Help?**
If you're still getting errors, check:
1. Browser console for additional error messages
2. Firebase Console → Authentication → Sign-in method (make sure Email/Password is enabled)
3. Your `.env` file format and location
4. That you restarted the development server after creating `.env`







