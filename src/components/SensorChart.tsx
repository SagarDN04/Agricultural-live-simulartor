import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";

interface ChartDataPoint {
  time: string;
  moisture: number;
  temp: number;
  npk: number;
}

interface SensorChartProps {
  data?: ChartDataPoint[];
}

export const SensorChart = ({ data = [] }: SensorChartProps) => {
  // Fallback data if no data is provided
  const fallbackData = [
    { time: "00:00", moisture: 45, temp: 22, npk: 85 },
    { time: "04:00", moisture: 42, temp: 20, npk: 84 },
    { time: "08:00", moisture: 38, temp: 24, npk: 82 },
    { time: "12:00", moisture: 35, temp: 28, npk: 80 },
    { time: "16:00", moisture: 32, temp: 26, npk: 78 },
    { time: "20:00", moisture: 40, temp: 23, npk: 83 },
  ];

  const chartData = data.length > 0 ? data : fallbackData;
  return (
    <Card className="col-span-full shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg">24-Hour Sensor Data Trends</CardTitle>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-border" />
            <XAxis 
              dataKey="time" 
              className="text-xs" 
              stroke="hsl(var(--muted-foreground))"
            />
            <YAxis 
              className="text-xs" 
              stroke="hsl(var(--muted-foreground))"
            />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "var(--radius)",
              }}
            />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="moisture" 
              stroke="hsl(var(--chart-1))" 
              strokeWidth={2}
              name="Soil Moisture %"
            />
            <Line 
              type="monotone" 
              dataKey="temp" 
              stroke="hsl(var(--chart-2))" 
              strokeWidth={2}
              name="Temperature °C"
            />
            <Line 
              type="monotone" 
              dataKey="npk" 
              stroke="hsl(var(--chart-3))" 
              strokeWidth={2}
              name="NPK Level %"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};
