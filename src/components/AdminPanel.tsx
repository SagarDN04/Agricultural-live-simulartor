import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Settings, Database, Trash2, Wifi, AlertTriangle } from 'lucide-react';
import { seedFirebaseData, clearFirebaseData } from '@/lib/seedFirebaseData';
import { testFirebaseConnection, validateFirebaseConfig } from '@/lib/testFirebaseConnection';

export const AdminPanel = () => {
  const [isSeeding, setIsSeeding] = useState(false);
  const [isClearing, setIsClearing] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [lastAction, setLastAction] = useState<string | null>(null);
  const [configValidation, setConfigValidation] = useState<any>(null);

  const handleSeedData = async () => {
    setIsSeeding(true);
    try {
      await seedFirebaseData();
      setLastAction('Data seeded successfully');
    } catch (error) {
      setLastAction(`Error seeding data: ${error}`);
    } finally {
      setIsSeeding(false);
    }
  };

  const handleClearData = async () => {
    setIsClearing(true);
    try {
      await clearFirebaseData();
      setLastAction('Data cleared successfully');
    } catch (error) {
      setLastAction(`Error clearing data: ${error}`);
    } finally {
      setIsClearing(false);
    }
  };

  const handleTestConnection = async () => {
    setIsTesting(true);
    try {
      const result = await testFirebaseConnection();
      setLastAction(result.message);
    } catch (error) {
      setLastAction(`Connection test failed: ${error}`);
    } finally {
      setIsTesting(false);
    }
  };

  const handleValidateConfig = () => {
    const validation = validateFirebaseConfig();
    setConfigValidation(validation);
    if (validation.isValid) {
      setLastAction('Firebase configuration is valid');
    } else {
      setLastAction(`Configuration issues: ${validation.issues.join(', ')}`);
    }
  };

  return (
    <Card className="shadow-soft">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Settings className="h-5 w-5 text-primary" />
          Firebase Admin Panel
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Connection Testing Section */}
        <div className="space-y-2">
          <h4 className="font-medium flex items-center gap-2">
            <Wifi className="h-4 w-4" />
            Test Connection
          </h4>
          <p className="text-sm text-muted-foreground">
            Test your Firebase connection and validate configuration
          </p>
          <div className="flex gap-2">
            <Button 
              onClick={handleValidateConfig}
              variant="outline"
              className="flex-1"
            >
              Validate Config
            </Button>
            <Button 
              onClick={handleTestConnection} 
              disabled={isTesting}
              className="flex-1"
            >
              {isTesting ? 'Testing...' : 'Test Connection'}
            </Button>
          </div>
        </div>

        {/* Configuration Issues */}
        {configValidation && !configValidation.isValid && (
          <div className="p-3 rounded-lg bg-destructive/10 border border-destructive/20">
            <div className="flex items-center gap-2 mb-2">
              <AlertTriangle className="h-4 w-4 text-destructive" />
              <h4 className="font-medium text-destructive">Configuration Issues</h4>
            </div>
            <ul className="text-sm text-destructive space-y-1">
              {configValidation.issues.map((issue: string, index: number) => (
                <li key={index}>• {issue}</li>
              ))}
            </ul>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h4 className="font-medium flex items-center gap-2">
              <Database className="h-4 w-4" />
              Seed Sample Data
            </h4>
            <p className="text-sm text-muted-foreground">
              Add sample sensor data, alerts, and recommendations to Firebase
            </p>
            <Button 
              onClick={handleSeedData} 
              disabled={isSeeding}
              className="w-full"
            >
              {isSeeding ? 'Seeding...' : 'Seed Data'}
            </Button>
          </div>
          
          <div className="space-y-2">
            <h4 className="font-medium flex items-center gap-2">
              <Trash2 className="h-4 w-4" />
              Clear All Data
            </h4>
            <p className="text-sm text-muted-foreground">
              Remove all data from Firebase collections
            </p>
            <Button 
              onClick={handleClearData} 
              disabled={isClearing}
              variant="destructive"
              className="w-full"
            >
              {isClearing ? 'Clearing...' : 'Clear Data'}
            </Button>
          </div>
        </div>

        {lastAction && (
          <div className="mt-4 p-3 rounded-lg bg-muted">
            <Badge variant="outline" className="mb-2">Last Action</Badge>
            <p className="text-sm">{lastAction}</p>
          </div>
        )}

        <div className="mt-4 p-3 rounded-lg bg-muted/50">
          <h4 className="font-medium mb-2">Firebase Collections:</h4>
          <div className="space-y-1 text-sm text-muted-foreground">
            <p>• <code>sensors</code> - Real-time sensor readings</p>
            <p>• <code>alerts</code> - System alerts and notifications</p>
            <p>• <code>recommendations</code> - AI-generated recommendations</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};
