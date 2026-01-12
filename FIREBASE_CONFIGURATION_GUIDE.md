# Firebase Configuration Guide

## 🚀 Quick Setup Steps

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"**
3. Enter project name: `rural-agro-dashboard` (or your preferred name)
4. Disable Google Analytics (optional for development)
5. Click **"Create project"**

### 2. Enable Firestore Database
1. In your project dashboard, click **"Firestore Database"** in the left sidebar
2. Click **"Create database"**
3. Select **"Start in test mode"** (allows read/write for development)
4. Choose a location close to your users
5. Click **"Done"**

### 3. Get Web App Configuration
1. In your project dashboard, click the web icon (`</>`) or **"Add app"**
2. Register your app with nickname: `rural-agro-dashboard`
3. **Copy the entire configuration object** that looks like this:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef123456789012"
};
```

### 4. Update Your Configuration
1. Open `src/lib/firebase.ts` in your project
2. Replace the entire `firebaseConfig` object with your real configuration
3. Save the file

### 5. Test Your Connection
1. Your development server should be running at `http://localhost:5173`
2. Open the dashboard in your browser
3. Look for the **"Firebase Admin Panel"** in the right sidebar
4. Click **"Validate Config"** to check for configuration issues
5. Click **"Test Connection"** to verify Firebase connectivity
6. If successful, click **"Seed Data"** to add sample data

## 🔧 Current Configuration Status

Your current configuration in `src/lib/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "R6zxLo9DCTADo5q1JNF82oWt80ma8LIcNHksK7FM", // ✅ This looks real!
  authDomain: "rural-agro-dashboard.firebaseapp.com",   // ⚠️ May need update
  projectId: "rural-agro-dashboard",                    // ⚠️ May need update  
  storageBucket: "rural-agro-dashboard.appspot.com",    // ⚠️ May need update
  messagingSenderId: "123456789012",                    // ❌ Placeholder
  appId: "1:123456789012:web:abcdef123456789012"       // ❌ Placeholder
};
```

## 🎯 What You Need to Do

1. **If your project ID is actually "rural-agro-dashboard"**:
   - You only need to update `messagingSenderId` and `appId` from your Firebase Console
   - Keep the `apiKey` and `authDomain` as they are

2. **If you created a different project**:
   - Replace ALL values with your actual Firebase configuration
   - Make sure the `projectId` matches exactly

## 🧪 Testing Your Setup

The Admin Panel now includes:
- **Validate Config**: Checks for placeholder values
- **Test Connection**: Tests actual Firebase connectivity
- **Seed Data**: Adds sample sensor data for testing
- **Clear Data**: Removes all test data

## 📊 Expected Data Structure

Once you seed data, you'll have these collections in Firestore:

### `sensors` Collection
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

### `alerts` Collection
```json
{
  "type": "warning|success|critical",
  "title": "Alert Title",
  "message": "Alert description",
  "timestamp": "Firebase Timestamp",
  "severity": "low|medium|high"
}
```

### `recommendations` Collection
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

## 🚨 Troubleshooting

### Common Issues:

1. **"Firebase App named '[DEFAULT]' already exists"**
   - This is normal and expected - ignore this error

2. **"Missing or insufficient permissions"**
   - Make sure Firestore is in "test mode"
   - Check that you're using the correct project ID

3. **"Failed to fetch sensor data"**
   - Verify your Firebase configuration
   - Check that Firestore database is created
   - Ensure you're connected to the internet

4. **Configuration validation fails**
   - Update placeholder values with real Firebase credentials
   - Make sure all required fields are filled

### Getting Help:
- Check browser console for detailed error messages
- Use the "Test Connection" button in the Admin Panel
- Verify your Firebase project settings match your configuration

## ✅ Success Indicators

You'll know everything is working when:
- ✅ "Validate Config" shows no issues
- ✅ "Test Connection" succeeds
- ✅ Sensor cards show real data instead of zeros
- ✅ Chart displays data points
- ✅ Alerts and recommendations appear

## 🎉 Next Steps

Once your Firebase is connected:
1. Replace sample data with real sensor data from your IoT devices
2. Set up proper Firestore security rules for production
3. Configure Firebase Cloud Functions for automated processing
4. Deploy your app using Firebase Hosting

Your dashboard is now ready to display real-time agricultural data from Firebase! 🌱
