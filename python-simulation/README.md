# Virtual ESP32 Simulation for Rural Agro Dashboard

This Python script simulates an ESP32 device and sends realistic agricultural sensor data to your Firebase database. This allows you to test your dashboard without any hardware.

## 🚀 Quick Setup

### Step 1: Install Python Dependencies
```bash
pip install -r requirements.txt
```

### Step 2: Get Firebase Service Account Key

1. Go to your [Firebase Console](https://console.firebase.google.com/)
2. Select your project
3. Click the gear icon ⚙️ → **Project settings**
4. Go to the **Service accounts** tab
5. Click **"Generate new private key"**
6. Download the JSON file and rename it to `serviceAccountKey.json`
7. Place it in this folder (`python-simulation/`)

### Step 3: Update Project ID

Edit `virtual_esp32.py` and update this line:
```python
PROJECT_ID = "rural-agro-dashboard"  # Change this to your actual Firebase project ID
```

### Step 4: Run the Simulation

```bash
python virtual_esp32.py
```

## 📊 What the Simulation Does

### Generates Realistic Sensor Data:
- **Temperature**: 20-35°C
- **Humidity**: 45-80%
- **Soil Moisture**: 25-65%
- **NPK Level**: 70-95%
- **Water Level**: 800-1500L
- **System Status**: Mostly 'active' with occasional 'maintenance'

### Sends Data to Firestore:
- **Collection**: `sensors`
- **Frequency**: Every 10 seconds
- **Format**: Matches your dashboard's expected data structure

### Generates Smart Alerts:
- **Critical**: Soil moisture < 30%
- **Warning**: Soil moisture < 40%
- **High Temperature**: > 32°C
- **Low NPK**: < 75%

### Creates AI Recommendations:
- **Irrigation**: When soil moisture is low
- **Fertilization**: When NPK levels are low
- **Confidence**: 80-98% based on sensor readings

## 🎯 Expected Output

When running, you'll see:
```
🚀 Starting Virtual ESP32 Simulation for Rural Agro Dashboard
============================================================
✅ Firebase connection successful with service account key.
🎧 Listening for commands from the website...
📊 Sending sensor data every 10 seconds...
Press Ctrl+C to stop the simulation
============================================================
✅ Data sent to Firestore: Temp=28.3°C, Moisture=42%, NPK=87%
🚨 Alert sent: Low Soil Moisture
🤖 Recommendation sent: Start irrigation - soil moisture at 42%
⏰ Waiting 10 seconds... (Current time: 15:30:45)
```

## 🔧 Troubleshooting

### "Firebase connection failed"
- Make sure `serviceAccountKey.json` is in the same folder
- Verify your project ID is correct
- Check that Firestore is enabled in your Firebase project

### "Permission denied"
- Make sure your service account has Firestore write permissions
- Check that Firestore is in "test mode" for development

### "Module not found"
- Run `pip install -r requirements.txt`
- Make sure you're using Python 3.7 or higher

## 📁 File Structure

```
python-simulation/
├── virtual_esp32.py          # Main simulation script
├── requirements.txt          # Python dependencies
├── serviceAccountKey.json    # Firebase service account key (you need to add this)
└── README.md                # This file
```

## 🎉 Next Steps

1. **Start the simulation**: `python virtual_esp32.py`
2. **Open your dashboard**: Go to `http://localhost:8080` (or whatever port your dev server is on)
3. **Watch real-time data**: The dashboard will update automatically every 10 seconds
4. **Test alerts**: Wait for low moisture conditions to trigger alerts
5. **Check recommendations**: AI recommendations will appear based on sensor readings

## 🔄 Data Flow

```
Python Script → Firebase Firestore → React Dashboard
     ↓                ↓                    ↓
Sensor Data → Real-time Updates → Live Display
```

Your dashboard will now receive live data from the simulated ESP32, allowing you to test all features without any hardware!
