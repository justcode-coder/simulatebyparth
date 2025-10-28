import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Cpu, Gauge, Clock, Zap } from "lucide-react";

export const SystemHealth = () => {
  const [uptime, setUptime] = useState("00:00:00");

  useEffect(() => {
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTime) / 1000);
      const hours = Math.floor(elapsed / 3600).toString().padStart(2, '0');
      const minutes = Math.floor((elapsed % 3600) / 60).toString().padStart(2, '0');
      const seconds = (elapsed % 60).toString().padStart(2, '0');
      setUptime(`${hours}:${minutes}:${seconds}`);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {/* FPS Display */}
      <Card className="p-6 bg-gradient-to-br from-neon-cyan/20 to-transparent backdrop-blur-md border-neon-cyan/50 shadow-neon-cyan">
        <div className="flex items-center gap-3 mb-4">
          <Zap className="h-8 w-8 text-neon-cyan animate-pulse" />
          <div>
            <h3 className="text-sm text-muted-foreground">YOLOv8 FPS</h3>
            <p className="text-3xl font-bold text-neon-cyan">27</p>
          </div>
        </div>
        <Progress value={90} className="h-2 bg-background" />
        <p className="text-xs text-muted-foreground mt-2">Real-time inference speed</p>
      </Card>

      {/* CPU Usage */}
      <Card className="p-6 bg-gradient-to-br from-neon-purple/20 to-transparent backdrop-blur-md border-neon-purple/50 shadow-neon-purple">
        <div className="flex items-center gap-3 mb-4">
          <Cpu className="h-8 w-8 text-neon-purple animate-pulse" />
          <div>
            <h3 className="text-sm text-muted-foreground">CPU Usage</h3>
            <p className="text-3xl font-bold text-neon-purple">62%</p>
          </div>
        </div>
        <Progress value={62} className="h-2 bg-background" />
        <p className="text-xs text-muted-foreground mt-2">Processor utilization</p>
      </Card>

      {/* GPU Usage */}
      <Card className="p-6 bg-gradient-to-br from-neon-magenta/20 to-transparent backdrop-blur-md border-neon-magenta/50">
        <div className="flex items-center gap-3 mb-4">
          <Gauge className="h-8 w-8 text-neon-magenta animate-pulse" />
          <div>
            <h3 className="text-sm text-muted-foreground">GPU Usage</h3>
            <p className="text-3xl font-bold text-neon-magenta">48%</p>
          </div>
        </div>
        <Progress value={48} className="h-2 bg-background" />
        <p className="text-xs text-muted-foreground mt-2">Graphics processing</p>
      </Card>

      {/* Uptime */}
      <Card className="p-6 bg-gradient-to-br from-neon-green/20 to-transparent backdrop-blur-md border-neon-green/50">
        <div className="flex items-center gap-3 mb-4">
          <Clock className="h-8 w-8 text-neon-green animate-pulse" />
          <div>
            <h3 className="text-sm text-muted-foreground">System Uptime</h3>
            <p className="text-2xl font-mono font-bold text-neon-green">{uptime}</p>
          </div>
        </div>
        <p className="text-xs text-muted-foreground mt-2">Running continuously</p>
      </Card>

      {/* Frame Time */}
      <Card className="lg:col-span-2 p-6 bg-card/40 backdrop-blur-md border-neon-yellow/30">
        <h3 className="text-xl font-bold mb-4 text-neon-yellow">Average Frame Time</h3>
        <div className="text-center">
          <p className="text-6xl font-bold text-neon-yellow mb-2">41</p>
          <p className="text-2xl text-muted-foreground">milliseconds</p>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4 text-center text-sm">
          <div>
            <p className="text-neon-cyan font-bold">Min: 38ms</p>
          </div>
          <div>
            <p className="text-neon-purple font-bold">Avg: 41ms</p>
          </div>
          <div>
            <p className="text-neon-magenta font-bold">Max: 45ms</p>
          </div>
        </div>
      </Card>

      {/* Memory Usage */}
      <Card className="lg:col-span-2 p-6 bg-card/40 backdrop-blur-md border-neon-blue/30">
        <h3 className="text-xl font-bold mb-4 text-neon-blue">Memory Usage</h3>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">System RAM</span>
              <span className="text-neon-cyan">4.2 GB / 8 GB</span>
            </div>
            <Progress value={52.5} className="h-3 bg-background" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-muted-foreground">GPU Memory</span>
              <span className="text-neon-purple">2.8 GB / 6 GB</span>
            </div>
            <Progress value={46.7} className="h-3 bg-background" />
          </div>
        </div>
      </Card>

      {/* Network Status */}
      <Card className="lg:col-span-4 p-6 bg-gradient-to-r from-neon-cyan/10 via-neon-purple/10 to-neon-magenta/10 backdrop-blur-md border-neon-cyan/30">
        <h3 className="text-xl font-bold mb-4 text-center text-neon-cyan">Network & Connectivity Status</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-cyan/30">
            <div className="h-3 w-3 bg-neon-green rounded-full mx-auto mb-2 animate-pulse" />
            <p className="text-sm font-bold text-neon-green">ESP32-CAM</p>
            <p className="text-xs text-muted-foreground">Connected</p>
          </div>
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-purple/30">
            <div className="h-3 w-3 bg-neon-green rounded-full mx-auto mb-2 animate-pulse" />
            <p className="text-sm font-bold text-neon-green">Arduino Mega</p>
            <p className="text-xs text-muted-foreground">COM3 Active</p>
          </div>
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-magenta/30">
            <div className="h-3 w-3 bg-neon-green rounded-full mx-auto mb-2 animate-pulse" />
            <p className="text-sm font-bold text-neon-green">Flask Server</p>
            <p className="text-xs text-muted-foreground">Port 5000</p>
          </div>
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-yellow/30">
            <div className="h-3 w-3 bg-neon-green rounded-full mx-auto mb-2 animate-pulse" />
            <p className="text-sm font-bold text-neon-green">AI Model</p>
            <p className="text-xs text-muted-foreground">Loaded</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
