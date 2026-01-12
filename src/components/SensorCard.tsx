import { LucideIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface SensorCardProps {
  title: string;
  value: string | number;
  unit?: string;
  icon: LucideIcon;
  trend?: "up" | "down" | "stable";
  status?: "optimal" | "warning" | "critical";
  lastUpdated?: string;
}

export const SensorCard = ({
  title,
  value,
  unit,
  icon: Icon,
  trend,
  status = "optimal",
  lastUpdated = "Just now"
}: SensorCardProps) => {
  const statusColors = {
    optimal: "text-success",
    warning: "text-warning",
    critical: "text-destructive"
  };

  return (
    <Card className="shadow-soft hover:shadow-elevated transition-shadow">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
        <div className={cn("rounded-lg p-2 bg-muted", statusColors[status])}>
          <Icon className="h-4 w-4" />
        </div>
      </CardHeader>
      <CardContent>
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-bold text-foreground">{value}</span>
          {unit && <span className="text-sm text-muted-foreground">{unit}</span>}
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          Updated {lastUpdated}
        </p>
      </CardContent>
    </Card>
  );
};
