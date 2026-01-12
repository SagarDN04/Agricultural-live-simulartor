import { useState, useEffect } from 'react';
import { collection, getDocs, doc, onSnapshot, query, orderBy, limit } from 'firebase/firestore';
import { db } from '@/lib/firebase';

export interface SensorData {
  id: string;
  timestamp: number;
  soilMoisture: number;
  temperature: number;
  npkLevel: number;
  waterLevel: number;
  systemStatus: 'active' | 'inactive' | 'maintenance';
}

export interface ChartDataPoint {
  time: string;
  moisture: number;
  temp: number;
  npk: number;
}

export const useSensorData = () => {
  const [sensorData, setSensorData] = useState<SensorData | null>(null);
  const [chartData, setChartData] = useState<ChartDataPoint[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchSensorData = async () => {
      try {
        setLoading(true);
        
        // Get the latest sensor reading
        const sensorRef = collection(db, 'sensors');
        const latestQuery = query(sensorRef, orderBy('timestamp', 'desc'), limit(1));
        const latestSnapshot = await getDocs(latestQuery);
        
        if (!latestSnapshot.empty) {
          const latestDoc = latestSnapshot.docs[0];
          setSensorData({
            id: latestDoc.id,
            ...latestDoc.data()
          } as SensorData);
        }

        // Get chart data (last 24 hours)
        const chartQuery = query(
          sensorRef, 
          orderBy('timestamp', 'desc'), 
          limit(24)
        );
        const chartSnapshot = await getDocs(chartQuery);
        
        const chartDataArray = chartSnapshot.docs.map(doc => {
          const data = doc.data();
          const date = new Date(data.timestamp);
          return {
            time: date.toLocaleTimeString('en-US', { 
              hour: '2-digit', 
              minute: '2-digit',
              hour12: false 
            }),
            moisture: data.soilMoisture,
            temp: data.temperature,
            npk: data.npkLevel
          };
        }).reverse(); // Reverse to show chronological order
        
        setChartData(chartDataArray);
        
      } catch (err) {
        console.error('Error fetching sensor data:', err);
        setError('Failed to fetch sensor data');
      } finally {
        setLoading(false);
      }
    };

    fetchSensorData();

    // Set up real-time listener for latest sensor data
    const sensorRef = collection(db, 'sensors');
    const latestQuery = query(sensorRef, orderBy('timestamp', 'desc'), limit(1));
    
    const unsubscribe = onSnapshot(latestQuery, (snapshot) => {
      if (!snapshot.empty) {
        const latestDoc = snapshot.docs[0];
        setSensorData({
          id: latestDoc.id,
          ...latestDoc.data()
        } as SensorData);
      }
    }, (err) => {
      console.error('Error in real-time listener:', err);
      setError('Failed to connect to real-time updates');
    });

    return () => unsubscribe();
  }, []);

  return { sensorData, chartData, loading, error };
};

export const useAlerts = () => {
  const [alerts, setAlerts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const alertsRef = collection(db, 'alerts');
        const snapshot = await getDocs(alertsRef);
        
        const alertsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setAlerts(alertsData);
      } catch (err) {
        console.error('Error fetching alerts:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAlerts();
  }, []);

  return { alerts, loading };
};

export const useRecommendations = () => {
  const [recommendations, setRecommendations] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRecommendations = async () => {
      try {
        const recommendationsRef = collection(db, 'recommendations');
        const snapshot = await getDocs(recommendationsRef);
        
        const recommendationsData = snapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data()
        }));
        
        setRecommendations(recommendationsData);
      } catch (err) {
        console.error('Error fetching recommendations:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchRecommendations();
  }, []);

  return { recommendations, loading };
};
