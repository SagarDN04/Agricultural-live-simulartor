import { Cloud, CloudRain, Droplets, Wind, MapPin, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";

const WEATHER_API_KEY = "AIzaSyB27o9m8W2KOiBcfLFaqUlM5XxSKWUyVKI";

interface WeatherData {
  temperature: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  forecast: Array<{
    day: string;
    temp: number;
  }>;
}

export const WeatherWidget = () => {
  const [city, setCity] = useState("Mumbai");
  const [state, setState] = useState("Maharashtra");
  const [country, setCountry] = useState("India");
  const [weatherData, setWeatherData] = useState<WeatherData>({
    temperature: 24,
    condition: "Partly Cloudy",
    humidity: 65,
    windSpeed: 12,
    forecast: [
      { day: "Tomorrow", temp: 26 },
      { day: "Wed", temp: 25 },
      { day: "Thu", temp: 24 }
    ]
  });
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const fetchWeatherData = async () => {
    setIsLoading(true);
    try {
      const location = `${city}, ${state}, ${country}`;
      
      // Using Open-Meteo API (free, no API key required)
      // First, geocode the location
      const geoResponse = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`
      );
      
      if (!geoResponse.ok) throw new Error("Location not found");
      
      const geoData = await geoResponse.json();
      if (!geoData.results || geoData.results.length === 0) {
        throw new Error("Location not found");
      }
      
      const { latitude, longitude, name } = geoData.results[0];
      
      // Get current weather and forecast
      const weatherResponse = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max&timezone=auto&forecast_days=4`
      );
      
      if (!weatherResponse.ok) throw new Error("Failed to fetch weather");
      
      const weather = await weatherResponse.json();
      
      // Map weather codes to conditions
      const getWeatherCondition = (code: number) => {
        if (code === 0) return "Clear Sky";
        if (code <= 3) return "Partly Cloudy";
        if (code <= 48) return "Foggy";
        if (code <= 67) return "Rainy";
        if (code <= 77) return "Snowy";
        if (code <= 82) return "Rain Showers";
        if (code <= 86) return "Snow Showers";
        return "Thunderstorm";
      };
      
      // Get daily forecast (skip today, get next 3 days)
      const dailyForecast = weather.daily.time.slice(1, 4).map((date: string, index: number) => {
        const day = new Date(date);
        const dayName = index === 0 ? "Tomorrow" : day.toLocaleDateString('en-US', { weekday: 'short' });
        return {
          day: dayName,
          temp: Math.round(weather.daily.temperature_2m_max[index + 1])
        };
      });
      
      setWeatherData({
        temperature: Math.round(weather.current.temperature_2m),
        condition: getWeatherCondition(weather.current.weather_code),
        humidity: weather.current.relative_humidity_2m,
        windSpeed: Math.round(weather.current.wind_speed_10m),
        forecast: dailyForecast
      });
      
      toast({
        title: "Weather Updated",
        description: `Showing weather for ${name}, ${country}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to fetch weather data. Please check your location.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchWeatherData();
  }, []);

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Cloud className="h-5 w-5 text-accent" />
          Current Weather
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-center gap-2 mb-3">
            <MapPin className="h-4 w-4 text-accent" />
            <span className="text-sm font-medium text-muted-foreground">Location</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <Input
              placeholder="City"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="text-sm"
            />
            <Input
              placeholder="State"
              value={state}
              onChange={(e) => setState(e.target.value)}
              className="text-sm"
            />
          </div>
          <Input
            placeholder="Country"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            className="text-sm"
          />
          <Button 
            onClick={fetchWeatherData} 
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                Loading...
              </>
            ) : (
              "Update Weather"
            )}
          </Button>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div className="flex items-center gap-3">
            <CloudRain className="h-12 w-12 text-accent" />
            <div>
              <p className="text-3xl font-bold">{weatherData.temperature}°C</p>
              <p className="text-sm text-muted-foreground">{weatherData.condition}</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4 border-t">
          <div className="flex items-center gap-2">
            <Droplets className="h-4 w-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Humidity</p>
              <p className="text-sm font-medium">{weatherData.humidity}%</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Wind className="h-4 w-4 text-accent" />
            <div>
              <p className="text-xs text-muted-foreground">Wind Speed</p>
              <p className="text-sm font-medium">{weatherData.windSpeed} km/h</p>
            </div>
          </div>
        </div>

        <div className="pt-4 border-t">
          <p className="text-xs font-medium text-muted-foreground mb-2">3-Day Forecast</p>
          <div className="flex justify-between">
            {weatherData.forecast.map((item) => (
              <div key={item.day} className="text-center">
                <p className="text-xs text-muted-foreground mb-1">{item.day}</p>
                <Cloud className="h-5 w-5 mx-auto text-accent mb-1" />
                <p className="text-sm font-medium">{item.temp}°</p>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
