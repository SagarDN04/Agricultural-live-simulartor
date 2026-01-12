import { Droplet, Sprout, Power, Settings } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const QuickActions = () => {
  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg">Quick Actions</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="h-auto flex-col gap-2 py-4">
          <Droplet className="h-5 w-5 text-accent" />
          <span className="text-sm">Start Irrigation</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4">
          <Sprout className="h-5 w-5 text-success" />
          <span className="text-sm">Apply Fertilizer</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4">
          <Power className="h-5 w-5 text-primary" />
          <span className="text-sm">System Status</span>
        </Button>
        <Button variant="outline" className="h-auto flex-col gap-2 py-4">
          <Settings className="h-5 w-5 text-secondary" />
          <span className="text-sm">Settings</span>
        </Button>
      </CardContent>
    </Card>
  );
};
