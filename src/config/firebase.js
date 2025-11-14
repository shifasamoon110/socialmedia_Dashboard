import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// Firebase configuration
// Replace these values with your actual Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBQ89vzw1pTsaIrkZuI13NGlApQCj32HOk",
  authDomain: "social-media-dashboard-71140.firebaseapp.com",
  projectId: "social-media-dashboard-71140",
  storageBucket: "social-media-dashboard-71140.firebasestorage.app",
  messagingSenderId: "261266436545",
  appId: "1:261266436545:web:9ee783c8178858466b3f40",
  measurementId: "G-BPWV7ZFMN6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Authentication and get a reference to the service
export const auth = getAuth(app);

// Initialize Cloud Firestore and get a reference to the service
export const db = getFirestore(app);

export default app;
