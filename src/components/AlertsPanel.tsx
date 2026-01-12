import { AlertCircle, CheckCircle, AlertTriangle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { useAlerts } from "@/hooks/useFirebaseData";

export const AlertsPanel = () => {
  const { alerts, loading } = useAlerts();

  // Fallback data if no alerts from Firebase
  const fallbackAlerts = [
    {
      id: 1,
      type: "warning",
      title: "Low Soil Moisture Detected",
      message: "Zone A requires irrigation soon",
      time: "5 min ago",
    },
    {
      id: 2,
      type: "success",
      title: "Irrigation Completed",
      message: "Zone B irrigation cycle finished",
      time: "15 min ago",
    },
    {
      id: 3,
      type: "critical",
      title: "Fertilizer Level Low",
      message: "NPK tank requires refill",
      time: "1 hour ago",
    },
  ];

  const displayAlerts = alerts.length > 0 ? alerts : fallbackAlerts;
  const getIcon = (type: string) => {
    switch (type) {
      case "success":
        return <CheckCircle className="h-4 w-4 text-success" />;
      case "warning":
        return <AlertTriangle className="h-4 w-4 text-warning" />;
      case "critical":
        return <AlertCircle className="h-4 w-4 text-destructive" />;
      default:
        return <AlertCircle className="h-4 w-4" />;
    }
  };

  const getBadgeVariant = (type: string) => {
    switch (type) {
      case "success":
        return "default";
      case "warning":
        return "secondary";
      case "critical":
        return "destructive";
      default:
        return "default";
    }
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg">Recent Alerts</CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[300px] pr-4">
          <div className="space-y-3">
            {displayAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors"
              >
                <div className="mt-0.5">{getIcon(alert.type)}</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="font-medium text-sm">{alert.title}</p>
                    <Badge variant={getBadgeVariant(alert.type)} className="text-xs">
                      {alert.type}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">{alert.message}</p>
                  <p className="text-xs text-muted-foreground mt-1">{alert.time}</p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
};
