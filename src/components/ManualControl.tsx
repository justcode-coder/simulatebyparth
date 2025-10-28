import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { PlusCircle, AlertTriangle, RotateCcw, Pause, Play } from "lucide-react";
import { toast } from "sonner";

export const ManualControl = () => {
  const [adaptiveMode, setAdaptiveMode] = useState(true);
  const [emergencyDetection, setEmergencyDetection] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const [serialConnected, setSerialConnected] = useState(true);

  const handleAction = (action: string) => {
    toast.success(`${action} executed`, {
      style: {
        background: "hsl(var(--card))",
        border: "1px solid hsl(var(--neon-cyan))",
        color: "hsl(var(--foreground))",
      },
    });
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Control Buttons */}
      <Card className="lg:col-span-2 p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30">
        <h2 className="text-xl font-bold mb-6 text-neon-cyan">Manual Controls & Testing</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <Button
            onClick={() => handleAction("Vehicle added to Road A")}
            className="h-24 bg-gradient-to-br from-neon-cyan/20 to-transparent border-2 border-neon-cyan/50 hover:shadow-neon-cyan hover:scale-105 transition-all duration-300"
          >
            <div className="text-center">
              <PlusCircle className="h-8 w-8 mx-auto mb-2 text-neon-cyan" />
              <span className="text-sm">Add Vehicle (Road A)</span>
            </div>
          </Button>

          <Button
            onClick={() => handleAction("Vehicle added to Road B")}
            className="h-24 bg-gradient-to-br from-neon-purple/20 to-transparent border-2 border-neon-purple/50 hover:shadow-neon-purple hover:scale-105 transition-all duration-300"
          >
            <div className="text-center">
              <PlusCircle className="h-8 w-8 mx-auto mb-2 text-neon-purple" />
              <span className="text-sm">Add Vehicle (Road B)</span>
            </div>
          </Button>

          <Button
            onClick={() => handleAction("Emergency triggered")}
            className="h-24 bg-gradient-to-br from-neon-red/20 to-transparent border-2 border-neon-red/50 hover:shadow-neon-red hover:scale-105 transition-all duration-300"
          >
            <div className="text-center">
              <AlertTriangle className="h-8 w-8 mx-auto mb-2 text-neon-red animate-pulse" />
              <span className="text-sm">Trigger Emergency</span>
            </div>
          </Button>

          <Button
            onClick={() => handleAction("System reset")}
            className="h-24 bg-gradient-to-br from-neon-yellow/20 to-transparent border-2 border-neon-yellow/50 hover:shadow-neon-cyan hover:scale-105 transition-all duration-300"
          >
            <div className="text-center">
              <RotateCcw className="h-8 w-8 mx-auto mb-2 text-neon-yellow" />
              <span className="text-sm">Reset System</span>
            </div>
          </Button>

          <Button
            onClick={() => {
              setIsPaused(!isPaused);
              handleAction(isPaused ? "Simulation resumed" : "Simulation paused");
            }}
            className="h-24 bg-gradient-to-br from-neon-magenta/20 to-transparent border-2 border-neon-magenta/50 hover:shadow-neon-purple hover:scale-105 transition-all duration-300"
          >
            <div className="text-center">
              {isPaused ? (
                <Play className="h-8 w-8 mx-auto mb-2 text-neon-magenta" />
              ) : (
                <Pause className="h-8 w-8 mx-auto mb-2 text-neon-magenta" />
              )}
              <span className="text-sm">{isPaused ? "Resume" : "Pause"} Simulation</span>
            </div>
          </Button>

          <Button
            onClick={() => handleAction("Force Green A activated")}
            className="h-24 bg-gradient-to-br from-neon-green/20 to-transparent border-2 border-neon-green/50 hover:shadow-neon-cyan hover:scale-105 transition-all duration-300"
          >
            <div className="text-center">
              <div className="h-8 w-8 mx-auto mb-2 bg-neon-green rounded-full animate-pulse" />
              <span className="text-sm">Force Green A</span>
            </div>
          </Button>
        </div>
      </Card>

      {/* Settings & Status */}
      <div className="space-y-6">
        {/* Mode Toggles */}
        <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-purple/30">
          <h2 className="text-xl font-bold mb-4 text-neon-purple">Mode Settings</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
              <span className="text-sm">Adaptive Mode</span>
              <Switch
                checked={adaptiveMode}
                onCheckedChange={setAdaptiveMode}
                className="data-[state=checked]:bg-neon-cyan"
              />
            </div>
            <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg border border-neon-red/30">
              <span className="text-sm">Emergency Detection</span>
              <Switch
                checked={emergencyDetection}
                onCheckedChange={setEmergencyDetection}
                className="data-[state=checked]:bg-neon-red"
              />
            </div>
          </div>
        </Card>

        {/* Arduino Connection */}
        <Card className="p-6 bg-gradient-to-br from-neon-green/10 to-transparent backdrop-blur-md border-neon-green/30">
          <h2 className="text-xl font-bold mb-4 text-neon-green">Arduino Connection</h2>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
              <span className="text-sm font-mono">Serial Port</span>
              <span className="text-sm text-neon-cyan">COM3</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-background/50 rounded-lg">
              <span className="text-sm">Status</span>
              <div className="flex items-center gap-2">
                <div className={`h-2 w-2 rounded-full animate-pulse ${serialConnected ? "bg-neon-green" : "bg-neon-red"}`} />
                <span className={`text-sm ${serialConnected ? "text-neon-green" : "text-neon-red"}`}>
                  {serialConnected ? "Connected ✅" : "Disconnected ❌"}
                </span>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
