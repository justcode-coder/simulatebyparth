import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Car, AlertCircle, Clock } from "lucide-react";

export const TrafficMonitor = () => {
  const [roadACount, setRoadACount] = useState(8);
  const [roadBCount, setRoadBCount] = useState(5);
  const [timer, setTimer] = useState(15);
  const [isEmergency, setIsEmergency] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer((prev) => (prev > 0 ? prev - 1 : 30));
      
      // Simulate log updates
      const time = new Date().toLocaleTimeString();
      const newLog = isEmergency 
        ? `[${time}] 🚑 Emergency mode active - Road B priority`
        : `[${time}] System: Adaptive mode running smoothly`;
      
      setLogs((prev) => [newLog, ...prev].slice(0, 10));
    }, 1000);

    return () => clearInterval(interval);
  }, [isEmergency]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Video Feed */}
      <Card className="lg:col-span-2 p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30 shadow-neon-cyan relative overflow-hidden">
        <h2 className="text-xl font-bold mb-4 text-neon-cyan flex items-center gap-2">
          <Car className="animate-pulse" />
          Live YOLOv8 Detection Feed
        </h2>
        <div className="aspect-video bg-background rounded-lg border-2 border-neon-purple/50 relative overflow-hidden shadow-neon-purple">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10" />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <Car className="h-16 w-16 text-neon-cyan mx-auto mb-4 animate-float" />
              <p className="text-muted-foreground">Camera Stream Placeholder</p>
              <p className="text-xs text-neon-cyan mt-2 font-mono">ESP32-CAM • 640x480 • 30fps</p>
            </div>
          </div>
          {/* Mock Detection Boxes */}
          <div className="absolute top-20 left-20 w-32 h-24 border-2 border-neon-green animate-pulse">
            <span className="absolute -top-6 left-0 text-xs text-neon-green bg-background/80 px-2 py-1 rounded">Car • 0.95</span>
          </div>
          <div className="absolute top-40 right-32 w-24 h-20 border-2 border-neon-yellow animate-pulse">
            <span className="absolute -top-6 left-0 text-xs text-neon-yellow bg-background/80 px-2 py-1 rounded">Bus • 0.89</span>
          </div>
        </div>
      </Card>

      {/* Vehicle Counts */}
      <div className="space-y-4">
        <Card className="p-6 bg-gradient-to-br from-neon-cyan/10 to-transparent backdrop-blur-md border-neon-cyan/30 shadow-neon-cyan">
          <h3 className="text-sm text-muted-foreground mb-2">Road A Count</h3>
          <p className="text-4xl font-bold text-neon-cyan animate-pulse">{roadACount}</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="h-2 w-2 bg-neon-green rounded-full animate-pulse" />
            <span className="text-xs text-neon-green">Green Signal Active</span>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-neon-purple/10 to-transparent backdrop-blur-md border-neon-purple/30 shadow-neon-purple">
          <h3 className="text-sm text-muted-foreground mb-2">Road B Count</h3>
          <p className="text-4xl font-bold text-neon-purple animate-pulse">{roadBCount}</p>
          <div className="flex items-center gap-2 mt-2">
            <div className="h-2 w-2 bg-neon-red rounded-full animate-pulse" />
            <span className="text-xs text-neon-red">Red Signal</span>
          </div>
        </Card>

        <Card className="p-6 bg-gradient-to-br from-neon-magenta/10 to-transparent backdrop-blur-md border-neon-magenta/30">
          <h3 className="text-sm text-muted-foreground mb-2">Total Vehicles</h3>
          <p className="text-4xl font-bold text-neon-magenta">{roadACount + roadBCount}</p>
        </Card>
      </div>

      {/* Signal Status */}
      <Card className="lg:col-span-2 p-6 bg-card/40 backdrop-blur-md border-neon-purple/30">
        <h2 className="text-xl font-bold mb-4 text-neon-purple flex items-center gap-2">
          <Clock className="animate-pulse" />
          Signal Timer & Status
        </h2>
        <div className="space-y-4">
          <div className="relative">
            <div className="flex justify-between mb-2">
              <span className="text-sm text-muted-foreground">Time Remaining</span>
              <span className="text-2xl font-mono font-bold text-neon-cyan">{timer}s</span>
            </div>
            <div className="h-4 bg-background rounded-full overflow-hidden border border-neon-cyan/50">
              <div 
                className="h-full bg-gradient-to-r from-neon-cyan to-neon-purple transition-all duration-1000 shadow-neon-cyan"
                style={{ width: `${(timer / 30) * 100}%` }}
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Badge className="py-3 bg-neon-green/20 text-neon-green border-neon-green/50 justify-center">
              ✓ Adaptive Mode Active
            </Badge>
            <Badge className="py-3 bg-neon-blue/20 text-neon-blue border-neon-blue/50 justify-center">
              AI-Optimized
            </Badge>
          </div>
        </div>
      </Card>

      {/* Emergency Alert */}
      <Card className="p-6 bg-gradient-to-br from-neon-red/20 to-transparent backdrop-blur-md border-neon-red/50 shadow-neon-red">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-6 w-6 text-neon-red animate-pulse flex-shrink-0" />
          <div>
            <h3 className="font-bold text-neon-red mb-2">Emergency Override</h3>
            {isEmergency ? (
              <p className="text-sm text-foreground">
                🚑 Ambulance detected on Road B
                <br />
                <span className="text-neon-red">Priority Override Engaged (19s remaining)</span>
              </p>
            ) : (
              <p className="text-sm text-muted-foreground">No emergency vehicles detected</p>
            )}
          </div>
        </div>
      </Card>

      {/* System Logs */}
      <Card className="lg:col-span-3 p-6 bg-background/90 backdrop-blur-md border-neon-green/30">
        <h2 className="text-xl font-bold mb-4 text-neon-green flex items-center gap-2">
          <span className="font-mono">{">"}</span>
          Status Log Console
        </h2>
        <div className="bg-black/50 rounded-lg p-4 h-48 overflow-y-auto font-mono text-sm border border-neon-green/30">
          {logs.map((log, i) => (
            <div key={i} className="text-neon-green mb-1 animate-pulse">
              {log}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
