# Social Media Dashboard

## 🌟 Purpose

The Social Media Dashboard helps individuals and teams monitor social media performance in one place. It provides an at-a-glance overview of key metrics (followers, engagement, reach), visual analytics (line, bar, doughnut charts), and productivity features (notifications, profile management), all behind secure authentication and with a polished, responsive UI that supports dark and light modes.

Typical use cases:
- Track high‑level social KPIs and trends
- Compare platform performance (e.g., Instagram vs Twitter)
- Review recent activity and alerts to take action
- Manage user profile information in-app

## 🚀 Features

### Authentication
- **Secure Login/Signup** with Firebase Authentication
- **Protected Routes** - Dashboard only accessible after login
- **Form Validation** with real-time error handling
- **Password Visibility Toggle** for better UX

### Dashboard Pages
- **Overview** - Summary of key metrics and recent activity
- **Analytics** - Detailed charts and platform comparisons
- **Profile** - User settings and account management
- **Notifications** - Activity feed with read/unread states

### Data Visualization
- **Line Chart** - Engagement rate over time
- **Doughnut Chart** - Post type distribution
- **Bar Chart** - Platform comparison
- **Interactive Tooltips** with hover effects

### UI/UX Features
- **Dark/Light Theme Toggle** with system preference detection
- **Responsive Design** - Works on all device sizes
- **Smooth Animations** using Framer Motion
- **Loading States** and skeleton screens
- **Toast Notifications** for user feedback
- **Modern Sidebar** with collapsible navigation

### Components
- **Reusable UI Components** - Card, Button, Modal, Input, Table
- **Chart Containers** with consistent styling
- **Stat Cards** with trend indicators
- **Activity Feed** with platform-specific styling

## 🛠 Tech Stack (and Why)

- **React 18 (JavaScript)**: Modern component model and hooks for building an interactive SPA quickly.
- **Vite**: Ultra‑fast dev server and build tool, instant HMR for a smooth developer experience.
- **Tailwind CSS**: Utility‑first styling for rapid, consistent UI and easy dark mode toggling.
- **Chart.js + react-chartjs-2**: Robust, themeable charts with a simple React wrapper.
- **Firebase Authentication**: Battle‑tested auth (Email/Password) with minimal backend overhead.
- **React Router (v6)**: Declarative routing and protected routes for authenticated areas.
- **Framer Motion**: Accessible, production‑ready animations to enhance perceived performance.
- **React Icons**: Large, tree‑shakable icon set (Heroicons et al.).
- **react-hot-toast**: Lightweight, non‑blocking user feedback.

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd social-media-dashboard
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up Firebase**
   - Create a new Firebase project at [Firebase Console](https://console.firebase.google.com/)
   - Enable Authentication (Email/Password)
   - Enable Firestore Database
   - Copy your Firebase config

4. **Configure environment variables**
   ```bash
   cp env.example .env
   ```
   
   Update `.env` with your Firebase configuration:
   ```env
   VITE_FIREBASE_API_KEY=your-api-key
   VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your-project-id
   VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
   VITE_FIREBASE_MESSAGING_SENDER_ID=123456789
   VITE_FIREBASE_APP_ID=your-app-id
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to `http://localhost:3000` (or `3001` if `3000` is busy; Vite will report the actual port in the terminal)

## 🏗 Project Structure

```
src/
├── components/           # Reusable components
│   ├── ui/               # Basic UI components
│   ├── charts/           # Chart components
│   ├── dashboard/        # Dashboard-specific components
│   └── layout/           # Layout components (Navbar, Sidebar, Layout shell)
├── contexts/             # React contexts (Auth, Theme)
├── pages/                # Page components
│   ├── dashboard/        # Dashboard pages (Overview, Analytics, Profile, Notifications)
│   ├── Login.jsx         # Authentication pages
│   └── Signup.jsx
├── data/                 # Mock data for charts and tables
├── config/               # Firebase configuration
├── App.jsx               # Main app component (routes)
└── main.jsx              # Entry point
```

## 🎨 Customization

### Themes
The app supports both dark and light themes. Theme preferences are stored in localStorage and respect system preferences.

### Colors
Update the color scheme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your primary color palette
      }
    }
  }
}
```

### Charts
Charts are built with Chart.js and can be customized in the respective chart components:
- `EngagementChart.jsx` - Line chart
- `PostTypeChart.jsx` - Doughnut chart
- `PlatformComparisonChart.jsx` - Bar chart

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints:
- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🔐 Authentication Flow

1. **Public Routes**: Login and Signup pages
2. **Protected Routes**: All dashboard pages
3. **Route Guards**: Automatic redirection to login if not authenticated
4. **Session Persistence**: User stays logged in across browser sessions

## 📊 Data Management

Currently using mock data for demonstration. To connect real data:

1. **Firestore Integration**: Update data fetching in components
2. **API Integration**: Replace mock data with real API calls
3. **Real-time Updates**: Add Firestore listeners for live data

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
# Deploy the dist folder to Vercel
```

### Netlify
```bash
npm run build
# Deploy the dist folder to Netlify
```

### Firebase Hosting
```bash
npm run build
firebase deploy
```

## 🧪 Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Code Style
- JavaScript (React 18) with clear, descriptive naming
- ESLint for code quality
- Prettier for code formatting
- Consistent component structure and early returns

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support or questions:
- Create an issue in the repository
- Check the documentation
- Review the code comments

---

**Built with ❤️ using React, TypeScript, and modern web technologies.**

