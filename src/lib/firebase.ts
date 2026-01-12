import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getAuth } from 'firebase/auth';

// Firebase configuration
// 🔥 UPDATE THESE VALUES WITH YOUR ACTUAL FIREBASE PROJECT CREDENTIALS
const firebaseConfig = {
  apiKey: "R6zxLo9DCTADo5q1JNF82oWt80ma8LIcNHksK7FM", // ✅ This looks real!
  authDomain: "agrosmart-7b7e3.firebaseapp.com",       // ✅ Updated to match your project
  projectId: "agrosmart-7b7e3",                        // ✅ Updated to your actual project ID
  storageBucket: "agrosmart-7b7e3.appspot.com",        // ✅ Updated to match your project
  messagingSenderId: "123456789012",                    // ❌ Update with real sender ID
  appId: "1:123456789012:web:abcdef123456789012"       // ❌ Update with real app ID
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
export const db = getFirestore(app);
export const auth = getAuth(app);

export default app;
