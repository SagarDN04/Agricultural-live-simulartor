import { Header } from "@/components/Header";
import { SensorCard } from "@/components/SensorCard";
import { WeatherWidget } from "@/components/WeatherWidget";
import { AlertsPanel } from "@/components/AlertsPanel";
import { AIRecommendations } from "@/components/AIRecommendations";
import { SensorChart } from "@/components/SensorChart";
import { QuickActions } from "@/components/QuickActions";
import { AdminPanel } from "@/components/AdminPanel";
import { Droplets, ThermometerSun, Sprout, Waves, Activity } from "lucide-react";
import { useSensorData } from "@/hooks/useFirebaseData";

const Index = () => {
  const { sensorData, chartData, loading, error } = useSensorData();

  // Helper function to determine status based on sensor values
  const getSensorStatus = (value: number, type: string) => {
    switch (type) {
      case 'moisture':
        if (value < 30) return 'critical';
        if (value < 50) return 'warning';
        return 'optimal';
      case 'temperature':
        if (value < 15 || value > 35) return 'critical';
        if (value < 20 || value > 30) return 'warning';
        return 'optimal';
      case 'npk':
        if (value < 60) return 'critical';
        if (value < 80) return 'warning';
        return 'optimal';
      case 'water':
        if (value < 500) return 'critical';
        if (value < 1000) return 'warning';
        return 'optimal';
      default:
        return 'optimal';
    }
  };

  // Helper function to get time since last update
  const getTimeAgo = (timestamp: number) => {
    const now = Date.now();
    const diff = now - timestamp;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours} hour${hours > 1 ? 's' : ''} ago`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-earth flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading sensor data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-earth flex items-center justify-center">
        <div className="text-center">
          <p className="text-destructive mb-4">Error: {error}</p>
          <p className="text-muted-foreground">Please check your Firebase connection</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-earth">
      <Header />
      
      <main className="container px-4 py-6 space-y-6">
        {/* Sensor Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          <SensorCard
            title="Soil Moisture"
            value={sensorData?.soilMoisture || 0}
            unit="%"
            icon={Droplets}
            status={getSensorStatus(sensorData?.soilMoisture || 0, 'moisture')}
            lastUpdated={sensorData ? getTimeAgo(sensorData.timestamp) : 'Unknown'}
          />
          <SensorCard
            title="Temperature"
            value={sensorData?.temperature || 0}
            unit="°C"
            icon={ThermometerSun}
            status={getSensorStatus(sensorData?.temperature || 0, 'temperature')}
            lastUpdated={sensorData ? getTimeAgo(sensorData.timestamp) : 'Unknown'}
          />
          <SensorCard
            title="NPK Level"
            value={sensorData?.npkLevel || 0}
            unit="%"
            icon={Sprout}
            status={getSensorStatus(sensorData?.npkLevel || 0, 'npk')}
            lastUpdated={sensorData ? getTimeAgo(sensorData.timestamp) : 'Unknown'}
          />
          <SensorCard
            title="Water Level"
            value={sensorData?.waterLevel || 0}
            unit="L"
            icon={Waves}
            status={getSensorStatus(sensorData?.waterLevel || 0, 'water')}
            lastUpdated={sensorData ? getTimeAgo(sensorData.timestamp) : 'Unknown'}
          />
          <SensorCard
            title="System Status"
            value={sensorData?.systemStatus || 'Unknown'}
            icon={Activity}
            status={sensorData?.systemStatus === 'active' ? 'optimal' : 'warning'}
            lastUpdated={sensorData ? getTimeAgo(sensorData.timestamp) : 'Unknown'}
          />
        </div>

        {/* Chart */}
        <SensorChart data={chartData} />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - AI Recommendations */}
          <div className="lg:col-span-2 space-y-6">
            <AIRecommendations />
            <AlertsPanel />
          </div>

          {/* Right Column - Weather & Quick Actions */}
          <div className="space-y-6">
            <WeatherWidget />
            <QuickActions />
            <AdminPanel />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Index;
