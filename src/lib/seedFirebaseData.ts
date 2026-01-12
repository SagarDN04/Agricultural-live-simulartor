import { collection, addDoc, Timestamp } from 'firebase/firestore';
import { db } from './firebase';

// Sample sensor data
const generateSensorData = () => {
  const now = Date.now();
  const data = [];
  
  // Generate 24 hours of data (one reading per hour)
  for (let i = 0; i < 24; i++) {
    const timestamp = now - (i * 60 * 60 * 1000); // Go back in time by hours
    data.push({
      timestamp,
      soilMoisture: Math.floor(Math.random() * 30) + 30, // 30-60%
      temperature: Math.floor(Math.random() * 15) + 20, // 20-35°C
      npkLevel: Math.floor(Math.random() * 25) + 70, // 70-95%
      waterLevel: Math.floor(Math.random() * 500) + 1000, // 1000-1500L
      systemStatus: 'active'
    });
  }
  
  return data;
};

// Sample alerts data
const generateAlertsData = () => [
  {
    type: "warning",
    title: "Low Soil Moisture Detected",
    message: "Zone A requires irrigation soon",
    timestamp: Date.now() - 5 * 60 * 1000, // 5 minutes ago
    severity: "medium"
  },
  {
    type: "success",
    title: "Irrigation Completed",
    message: "Zone B irrigation cycle finished successfully",
    timestamp: Date.now() - 15 * 60 * 1000, // 15 minutes ago
    severity: "low"
  },
  {
    type: "critical",
    title: "Fertilizer Level Low",
    message: "NPK tank requires immediate refill",
    timestamp: Date.now() - 60 * 60 * 1000, // 1 hour ago
    severity: "high"
  }
];

// Sample recommendations data
const generateRecommendationsData = () => [
  {
    type: "irrigation",
    action: "Start irrigation in Zone A",
    reason: "Soil moisture at 35%, optimal threshold is 45%",
    duration: "30 minutes",
    waterAmount: "200L",
    confidence: 95,
    timestamp: Date.now(),
    status: "pending"
  },
  {
    type: "fertilizer",
    action: "Apply NPK fertilizer to Zone C",
    reason: "Nitrogen levels below optimal for current growth stage",
    amount: "5kg NPK 20-10-10",
    confidence: 88,
    timestamp: Date.now(),
    status: "pending"
  }
];

// Function to seed the database
export const seedFirebaseData = async () => {
  try {
    console.log('Starting to seed Firebase data...');
    
    // Add sensor data
    const sensorData = generateSensorData();
    const sensorsRef = collection(db, 'sensors');
    
    for (const data of sensorData) {
      await addDoc(sensorsRef, {
        ...data,
        timestamp: Timestamp.fromMillis(data.timestamp)
      });
    }
    console.log(`Added ${sensorData.length} sensor readings`);
    
    // Add alerts
    const alertsData = generateAlertsData();
    const alertsRef = collection(db, 'alerts');
    
    for (const alert of alertsData) {
      await addDoc(alertsRef, {
        ...alert,
        timestamp: Timestamp.fromMillis(alert.timestamp)
      });
    }
    console.log(`Added ${alertsData.length} alerts`);
    
    // Add recommendations
    const recommendationsData = generateRecommendationsData();
    const recommendationsRef = collection(db, 'recommendations');
    
    for (const recommendation of recommendationsData) {
      await addDoc(recommendationsRef, {
        ...recommendation,
        timestamp: Timestamp.fromMillis(recommendation.timestamp)
      });
    }
    console.log(`Added ${recommendationsData.length} recommendations`);
    
    console.log('Firebase data seeding completed successfully!');
    
  } catch (error) {
    console.error('Error seeding Firebase data:', error);
    throw error;
  }
};

// Function to clear all data (useful for testing)
export const clearFirebaseData = async () => {
  try {
    console.log('Clearing Firebase data...');
    // Note: In a real app, you'd want to implement proper deletion
    // For now, this is just a placeholder
    console.log('Data clearing functionality would be implemented here');
  } catch (error) {
    console.error('Error clearing Firebase data:', error);
    throw error;
  }
};
