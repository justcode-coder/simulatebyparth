import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { Save } from "lucide-react";
import { toast } from "sonner";

export const Settings = () => {
  const [minGreen, setMinGreen] = useState([15]);
  const [maxGreen, setMaxGreen] = useState([60]);
  const [timePerVehicle, setTimePerVehicle] = useState([3]);
  const [yellowDelay, setYellowDelay] = useState([2]);
  const [fairnessSwitching, setFairnessSwitching] = useState(true);
  const [emergencyDetection, setEmergencyDetection] = useState(true);
  const [fallbackMode, setFallbackMode] = useState(true);

  const handleSave = () => {
    toast.success("Configuration saved successfully!", {
      style: {
        background: "hsl(var(--card))",
        border: "1px solid hsl(var(--neon-cyan))",
        color: "hsl(var(--foreground))",
      },
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30">
        <h2 className="text-2xl font-bold mb-6 text-neon-cyan">Traffic Control Settings</h2>

        {/* Timing Controls */}
        <div className="space-y-6">
          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Minimum Green Time</label>
              <span className="text-neon-cyan font-mono">{minGreen[0]}s</span>
            </div>
            <Slider
              value={minGreen}
              onValueChange={setMinGreen}
              min={10}
              max={30}
              step={1}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Maximum Green Time</label>
              <span className="text-neon-purple font-mono">{maxGreen[0]}s</span>
            </div>
            <Slider
              value={maxGreen}
              onValueChange={setMaxGreen}
              min={30}
              max={90}
              step={5}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Time Per Vehicle</label>
              <span className="text-neon-magenta font-mono">{timePerVehicle[0]}s</span>
            </div>
            <Slider
              value={timePerVehicle}
              onValueChange={setTimePerVehicle}
              min={1}
              max={5}
              step={0.5}
              className="w-full"
            />
          </div>

          <div>
            <div className="flex justify-between mb-2">
              <label className="text-sm font-medium">Yellow Signal Delay</label>
              <span className="text-neon-yellow font-mono">{yellowDelay[0]}s</span>
            </div>
            <Slider
              value={yellowDelay}
              onValueChange={setYellowDelay}
              min={1}
              max={5}
              step={1}
              className="w-full"
            />
          </div>
        </div>
      </Card>

      {/* Feature Toggles */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-purple/30">
        <h2 className="text-2xl font-bold mb-6 text-neon-purple">Feature Configuration</h2>
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-neon-cyan/30">
            <div>
              <p className="font-medium text-foreground">Enable Fairness Switching</p>
              <p className="text-xs text-muted-foreground">Ensure balanced signal distribution</p>
            </div>
            <Switch
              checked={fairnessSwitching}
              onCheckedChange={setFairnessSwitching}
              className="data-[state=checked]:bg-neon-cyan"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-neon-red/30">
            <div>
              <p className="font-medium text-foreground">Enable Emergency Detection</p>
              <p className="text-xs text-muted-foreground">Priority override for ambulances</p>
            </div>
            <Switch
              checked={emergencyDetection}
              onCheckedChange={setEmergencyDetection}
              className="data-[state=checked]:bg-neon-red"
            />
          </div>

          <div className="flex items-center justify-between p-4 bg-background/50 rounded-lg border border-neon-green/30">
            <div>
              <p className="font-medium text-foreground">Enable Fallback Mode</p>
              <p className="text-xs text-muted-foreground">Fixed timing if AI fails</p>
            </div>
            <Switch
              checked={fallbackMode}
              onCheckedChange={setFallbackMode}
              className="data-[state=checked]:bg-neon-green"
            />
          </div>
        </div>
      </Card>

      {/* Save Button */}
      <Button
        onClick={handleSave}
        className="w-full h-14 bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border-2 border-neon-cyan/50 hover:shadow-neon-cyan hover:scale-105 transition-all duration-300 text-lg"
      >
        <Save className="mr-2 h-6 w-6 text-neon-cyan" />
        Save Configuration
      </Button>
    </div>
  );
};
