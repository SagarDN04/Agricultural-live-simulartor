import firebase_admin
from firebase_admin import credentials, firestore
import time
import random
import json
from datetime import datetime

# ❗ UPDATE THIS WITH YOUR DATABASE URL ❗
# Replace with your actual Firebase project ID
PROJECT_ID = "agrosmart-7b7e3"  # Update this with your actual project ID

# --- You don't need to change anything below this line ---

def initialize_firebase():
    """Initialize Firebase Admin SDK"""
    try:
        # Try to initialize with service account key
        cred = credentials.Certificate("serviceAccountKey.json")
        firebase_admin.initialize_app(cred)
        print("Firebase connection successful with service account key.")
        return True
    except Exception as e:
        print(f"Firebase connection failed with service account key: {e}")
        print("Make sure 'serviceAccountKey.json' is in the same folder.")
        return False

def generate_sensor_data():
    """Generate realistic sensor data"""
    # Generate realistic agricultural sensor data
    temperature = round(random.uniform(20.0, 35.0), 1)  # 20-35°C
    humidity = round(random.uniform(45.0, 80.0), 1)     # 45-80%
    soil_moisture = random.randint(25, 65)              # 25-65%
    npk_level = random.randint(70, 95)                  # 70-95%
    water_level = random.randint(800, 1500)             # 800-1500L
    system_status = random.choice(['active', 'active', 'active', 'maintenance'])  # Mostly active
    
    return {
        'timestamp': time.time() * 1000,  # Convert to milliseconds
        'soilMoisture': soil_moisture,
        'temperature': temperature,
        'npkLevel': npk_level,
        'waterLevel': water_level,
        'systemStatus': system_status,
        'humidity': humidity  # Bonus sensor
    }

def send_to_firestore(data):
    """Send sensor data to Firestore"""
    try:
        db = firestore.client()
        
        # Add to sensors collection
        doc_ref = db.collection('sensors').document()
        doc_ref.set(data)
        
        print(f"Data sent to Firestore: Temp={data['temperature']}°C, Moisture={data['soilMoisture']}%, NPK={data['npkLevel']}%")
        return True
        
    except Exception as e:
        print(f"Error sending to Firestore: {e}")
        return False

def generate_alert_if_needed(data):
    """Generate alerts based on sensor thresholds"""
    alerts = []
    
    if data['soilMoisture'] < 30:
        alerts.append({
            'type': 'critical',
            'title': 'Critical Soil Moisture',
            'message': f"Soil moisture is critically low at {data['soilMoisture']}%",
            'timestamp': time.time() * 1000,
            'severity': 'high'
        })
    elif data['soilMoisture'] < 40:
        alerts.append({
            'type': 'warning',
            'title': 'Low Soil Moisture',
            'message': f"Soil moisture is low at {data['soilMoisture']}% - irrigation recommended",
            'timestamp': time.time() * 1000,
            'severity': 'medium'
        })
    
    if data['temperature'] > 32:
        alerts.append({
            'type': 'warning',
            'title': 'High Temperature',
            'message': f"Temperature is high at {data['temperature']}°C - monitor plant stress",
            'timestamp': time.time() * 1000,
            'severity': 'medium'
        })
    
    if data['npkLevel'] < 75:
        alerts.append({
            'type': 'warning',
            'title': 'Low NPK Levels',
            'message': f"NPK levels are low at {data['npkLevel']}% - fertilization needed",
            'timestamp': time.time() * 1000,
            'severity': 'medium'
        })
    
    return alerts

def send_alerts(alerts):
    """Send alerts to Firestore"""
    if not alerts:
        return
    
    try:
        db = firestore.client()
        
        for alert in alerts:
            doc_ref = db.collection('alerts').document()
            doc_ref.set(alert)
            print(f"Alert sent: {alert['title']}")
            
    except Exception as e:
        print(f"Error sending alerts: {e}")

def generate_recommendations(data):
    """Generate AI recommendations based on sensor data"""
    recommendations = []
    
    if data['soilMoisture'] < 40:
        recommendations.append({
            'type': 'irrigation',
            'action': f'Start irrigation - soil moisture at {data["soilMoisture"]}%',
            'reason': f'Optimal soil moisture threshold is 45%, current level is {data["soilMoisture"]}%',
            'duration': '30 minutes',
            'waterAmount': f'{random.randint(150, 250)}L',
            'confidence': random.randint(85, 98),
            'timestamp': time.time() * 1000,
            'status': 'pending'
        })
    
    if data['npkLevel'] < 80:
        recommendations.append({
            'type': 'fertilizer',
            'action': f'Apply NPK fertilizer - current level {data["npkLevel"]}%',
            'reason': f'NPK levels below optimal threshold of 80% for current growth stage',
            'amount': f'{random.randint(3, 7)}kg NPK 20-10-10',
            'confidence': random.randint(80, 95),
            'timestamp': time.time() * 1000,
            'status': 'pending'
        })
    
    return recommendations

def send_recommendations(recommendations):
    """Send recommendations to Firestore"""
    if not recommendations:
        return
    
    try:
        db = firestore.client()
        
        for rec in recommendations:
            doc_ref = db.collection('recommendations').document()
            doc_ref.set(rec)
            print(f"Recommendation sent: {rec['action']}")
            
    except Exception as e:
        print(f"Error sending recommendations: {e}")

def main():
    """Main simulation loop"""
    print("Starting Virtual ESP32 Simulation for Rural Agro Dashboard")
    print("=" * 60)
    
    # Initialize Firebase
    if not initialize_firebase():
        print("Failed to initialize Firebase. Exiting.")
        return
    
    print("Listening for commands from the website...")
    print("Sending sensor data every 10 seconds...")
    print("Press Ctrl+C to stop the simulation")
    print("=" * 60)
    
    # Main simulation loop
    while True:
        try:
            # Generate sensor data
            sensor_data = generate_sensor_data()
            
            # Send to Firestore
            if send_to_firestore(sensor_data):
                # Generate and send alerts
                alerts = generate_alert_if_needed(sensor_data)
                send_alerts(alerts)
                
                # Generate and send recommendations (less frequently)
                if random.random() < 0.3:  # 30% chance each cycle
                    recommendations = generate_recommendations(sensor_data)
                    send_recommendations(recommendations)
            
            # Wait for 10 seconds
            print(f"Waiting 10 seconds... (Current time: {datetime.now().strftime('%H:%M:%S')})")
            time.sleep(10)
            
        except KeyboardInterrupt:
            print("\nSimulation stopped by user.")
            break
        except Exception as e:
            print(f"An error occurred: {e}")
            print("Waiting 10 seconds before retry...")
            time.sleep(10)

if __name__ == "__main__":
    main()
