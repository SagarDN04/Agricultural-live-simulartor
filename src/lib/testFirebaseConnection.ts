import { db } from './firebase';
import { collection, addDoc, getDocs, Timestamp } from 'firebase/firestore';

export const testFirebaseConnection = async () => {
  try {
    console.log('Testing Firebase connection...');
    
    // Test 1: Try to read from a test collection
    const testRef = collection(db, 'test');
    const snapshot = await getDocs(testRef);
    console.log('✅ Firebase connection successful!');
    console.log(`Found ${snapshot.size} documents in test collection`);
    
    // Test 2: Try to write a test document
    await addDoc(testRef, {
      message: 'Firebase connection test',
      timestamp: Timestamp.now(),
      status: 'success'
    });
    console.log('✅ Write test successful!');
    
    return { success: true, message: 'Firebase connection working perfectly!' };
    
  } catch (error) {
    console.error('❌ Firebase connection failed:', error);
    return { 
      success: false, 
      message: `Connection failed: ${error}`,
      error: error
    };
  }
};

// Function to validate Firebase config
export const validateFirebaseConfig = () => {
  const config = {
    apiKey: "R6zxLo9DCTADo5q1JNF82oWt80ma8LIcNHksK7FM",
    authDomain: "rural-agro-dashboard.firebaseapp.com",
    projectId: "rural-agro-dashboard",
    storageBucket: "rural-agro-dashboard.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef123456789012"
  };
  
  const issues = [];
  
  if (!config.apiKey || config.apiKey === "R6zxLo9DCTADo5q1JNF82oWt80ma8LIcNHksK7FM") {
    if (config.apiKey === "R6zxLo9DCTADo5q1JNF82oWt80ma8LIcNHksK7FM") {
      issues.push("API Key appears to be a placeholder - please update with your real Firebase API key");
    } else {
      issues.push("API Key is missing");
    }
  }
  
  if (config.projectId === "rural-agro-dashboard" && !config.apiKey.includes("your")) {
    // This might be a real project ID, but we should verify
    console.log("Project ID looks like it might be real, but please verify it matches your Firebase project");
  }
  
  if (config.messagingSenderId === "123456789012") {
    issues.push("Messaging Sender ID is a placeholder - please update with your real sender ID");
  }
  
  if (config.appId === "1:123456789012:web:abcdef123456789012") {
    issues.push("App ID is a placeholder - please update with your real app ID");
  }
  
  return {
    isValid: issues.length === 0,
    issues,
    config
  };
};
