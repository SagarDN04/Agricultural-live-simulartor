import { Brain, Droplet, Sprout, CheckCircle, X } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useRecommendations } from "@/hooks/useFirebaseData";

export const AIRecommendations = () => {
  const { recommendations, loading } = useRecommendations();

  // Fallback data if no recommendations from Firebase
  const fallbackRecommendations = [
    {
      id: 1,
      type: "irrigation",
      action: "Start irrigation in Zone A",
      reason: "Soil moisture at 35%, optimal threshold is 45%",
      duration: "30 minutes",
      waterAmount: "200L",
      confidence: 95,
    },
    {
      id: 2,
      type: "fertilizer",
      action: "Apply NPK fertilizer to Zone C",
      reason: "Nitrogen levels below optimal for current growth stage",
      amount: "5kg NPK 20-10-10",
      confidence: 88,
    },
  ];

  const displayRecommendations = recommendations.length > 0 ? recommendations : fallbackRecommendations;
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          AI Recommendations
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {displayRecommendations.map((rec) => (
          <div
            key={rec.id}
            className="p-4 rounded-lg border bg-card hover:shadow-soft transition-shadow"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="rounded-lg p-2 bg-primary/10">
                {rec.type === "irrigation" ? (
                  <Droplet className="h-4 w-4 text-primary" />
                ) : (
                  <Sprout className="h-4 w-4 text-primary" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-medium">{rec.action}</p>
                  <Badge variant="outline" className="text-xs">
                    {rec.confidence}% confident
                  </Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{rec.reason}</p>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  {rec.type === "irrigation" ? (
                    <>
                      <span>Duration: {rec.duration}</span>
                      <span>Water: {rec.waterAmount}</span>
                    </>
                  ) : (
                    <span>Amount: {rec.amount}</span>
                  )}
                </div>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="flex-1">
                <CheckCircle className="h-4 w-4 mr-1" />
                Approve & Execute
              </Button>
              <Button size="sm" variant="outline">
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
};
