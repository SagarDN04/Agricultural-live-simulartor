# Firebase Integration Setup Guide

This guide will help you set up Firebase for your Rural Agro Dashboard and connect it to display real-time sensor data.

## Prerequisites

- A Firebase project created in the [Firebase Console](https://console.firebase.google.com/)
- Node.js and npm installed
- The Firebase SDK has been installed (`npm install firebase`)

## Firebase Configuration

### 1. Update Firebase Config

The Firebase configuration is located in `src/lib/firebase.ts`. You need to replace the placeholder values with your actual Firebase project credentials:

```typescript
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};
```

### 2. Get Your Firebase Credentials

1. Go to the [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Go to Project Settings (gear icon)
4. Scroll down to "Your apps" section
5. Click on the web app icon (`</>`) or create a new web app
6. Copy the configuration object

### 3. Enable Firestore Database

1. In the Firebase Console, go to "Firestore Database"
2. Click "Create database"
3. Choose "Start in test mode" (for development)
4. Select a location for your database

## Data Structure

The application expects the following Firestore collections:

### 1. `sensors` Collection
Document structure:
```json
{
  "timestamp": "Firebase Timestamp",
  "soilMoisture": 35,
  "temperature": 28,
  "npkLevel": 78,
  "waterLevel": 1250,
  "systemStatus": "active"
}
```

### 2. `alerts` Collection
Document structure:
```json
{
  "type": "warning|success|critical",
  "title": "Alert Title",
  "message": "Alert description",
  "timestamp": "Firebase Timestamp",
  "severity": "low|medium|high"
}
```

### 3. `recommendations` Collection
Document structure:
```json
{
  "type": "irrigation|fertilizer",
  "action": "Action description",
  "reason": "Reason for recommendation",
  "duration": "30 minutes",
  "waterAmount": "200L",
  "confidence": 95,
  "timestamp": "Firebase Timestamp",
  "status": "pending|approved|rejected"
}
```

## Seeding Sample Data

The application includes an Admin Panel that allows you to seed sample data for testing:

1. Start the development server: `npm run dev`
2. Navigate to the dashboard
3. Look for the "Firebase Admin Panel" in the right sidebar
4. Click "Seed Data" to populate your Firebase with sample data
5. The dashboard will automatically update with the new data

## Features

### Real-time Data Updates
- Sensor data updates in real-time using Firestore listeners
- Automatic status indicators based on sensor thresholds
- Live timestamp updates showing "time ago" format

### Smart Status Indicators
- **Soil Moisture**: Critical < 30%, Warning < 50%, Optimal ≥ 50%
- **Temperature**: Critical < 15°C or > 35°C, Warning < 20°C or > 30°C, Optimal 20-30°C
- **NPK Level**: Critical < 60%, Warning < 80%, Optimal ≥ 80%
- **Water Level**: Critical < 500L, Warning < 1000L, Optimal ≥ 1000L

### Error Handling
- Loading states while fetching data
- Error messages for connection issues
- Fallback to static data if Firebase is unavailable

## Custom Hooks

The application uses custom React hooks for data management:

### `useSensorData()`
- Fetches latest sensor readings
- Provides 24-hour chart data
- Handles real-time updates
- Returns: `{ sensorData, chartData, loading, error }`

### `useAlerts()`
- Fetches system alerts
- Returns: `{ alerts, loading }`

### `useRecommendations()`
- Fetches AI recommendations
- Returns: `{ recommendations, loading }`

## Security Rules (Recommended)

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow read access to all users
    match /{document=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## Troubleshooting

### Common Issues

1. **"Firebase App named '[DEFAULT]' already exists"**
   - This error occurs if Firebase is initialized multiple times
   - The configuration is already set up correctly

2. **"Missing or insufficient permissions"**
   - Check your Firestore security rules
   - Ensure you're in test mode for development

3. **"Failed to fetch sensor data"**
   - Verify your Firebase configuration
   - Check your internet connection
   - Ensure Firestore is enabled in your project

4. **No data showing**
   - Use the Admin Panel to seed sample data
   - Check the browser console for errors
   - Verify your Firebase project ID matches the configuration

### Getting Help

1. Check the browser console for detailed error messages
2. Verify your Firebase project settings
3. Ensure all required Firestore collections exist
4. Test the connection using the Admin Panel

## Next Steps

1. Replace the sample data with real sensor data from your IoT devices
2. Implement proper authentication for production use
3. Set up Firebase Cloud Functions for automated data processing
4. Configure Firebase Hosting for deployment
5. Add push notifications for critical alerts

## File Structure

```
src/
├── lib/
│   ├── firebase.ts          # Firebase configuration
│   └── seedFirebaseData.ts  # Data seeding utilities
├── hooks/
│   └── useFirebaseData.ts   # Custom hooks for data fetching
├── components/
│   ├── AdminPanel.tsx       # Admin interface for data management
│   └── ...                  # Other components (updated to use Firebase data)
└── pages/
    └── Index.tsx            # Main dashboard (updated to use Firebase)
```

The dashboard is now fully integrated with Firebase and will display real-time data from your Firestore database!
