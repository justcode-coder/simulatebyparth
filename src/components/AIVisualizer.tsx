import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Eye, Target, Zap } from "lucide-react";

export const AIVisualizer = () => {
  return (
    <div className="space-y-6">
      {/* AI Model Info */}
      <Card className="p-6 bg-gradient-to-br from-neon-cyan/20 to-neon-purple/20 backdrop-blur-md border-neon-cyan/50 shadow-neon-cyan">
        <div className="flex items-center gap-4 mb-6">
          <div className="relative">
            <Brain className="h-16 w-16 text-neon-cyan animate-pulse" />
            <div className="absolute inset-0 blur-2xl bg-neon-cyan/40 animate-glow" />
          </div>
          <div>
            <h2 className="text-3xl font-bold text-neon-cyan">AI Intelligence Core</h2>
            <p className="text-muted-foreground">YOLOv8s + SORT Tracking Algorithm</p>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-background/50 rounded-lg border border-neon-cyan/30 text-center">
            <Eye className="h-8 w-8 text-neon-cyan mx-auto mb-2 animate-pulse" />
            <p className="text-2xl font-bold text-neon-cyan">98.5%</p>
            <p className="text-xs text-muted-foreground mt-1">Detection Accuracy</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-purple/30 text-center">
            <Target className="h-8 w-8 text-neon-purple mx-auto mb-2 animate-pulse" />
            <p className="text-2xl font-bold text-neon-purple">27 FPS</p>
            <p className="text-xs text-muted-foreground mt-1">Processing Speed</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-magenta/30 text-center">
            <Zap className="h-8 w-8 text-neon-magenta mx-auto mb-2 animate-pulse" />
            <p className="text-2xl font-bold text-neon-magenta">0.89</p>
            <p className="text-xs text-muted-foreground mt-1">Confidence Score</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-green/30 text-center">
            <Brain className="h-8 w-8 text-neon-green mx-auto mb-2 animate-pulse" />
            <p className="text-2xl font-bold text-neon-green">4</p>
            <p className="text-xs text-muted-foreground mt-1">Object Classes</p>
          </div>
        </div>
      </Card>

      {/* Detection Classes */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-purple/30">
        <h2 className="text-xl font-bold mb-4 text-neon-purple">Detection Classes & Confidence</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-gradient-to-r from-neon-cyan/10 to-transparent rounded-lg border border-neon-cyan/30">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-neon-cyan">🚗 Car</span>
              <Badge className="bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50">0.95</Badge>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-neon-cyan" style={{ width: "95%" }} />
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-neon-purple/10 to-transparent rounded-lg border border-neon-purple/30">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-neon-purple">🚌 Bus</span>
              <Badge className="bg-neon-purple/20 text-neon-purple border-neon-purple/50">0.89</Badge>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-neon-purple" style={{ width: "89%" }} />
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-neon-magenta/10 to-transparent rounded-lg border border-neon-magenta/30">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-neon-magenta">🚚 Truck</span>
              <Badge className="bg-neon-magenta/20 text-neon-magenta border-neon-magenta/50">0.91</Badge>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-neon-magenta" style={{ width: "91%" }} />
            </div>
          </div>

          <div className="p-4 bg-gradient-to-r from-neon-yellow/10 to-transparent rounded-lg border border-neon-yellow/30">
            <div className="flex justify-between items-center mb-2">
              <span className="font-bold text-neon-yellow">🏍️ Bike</span>
              <Badge className="bg-neon-yellow/20 text-neon-yellow border-neon-yellow/50">0.87</Badge>
            </div>
            <div className="h-2 bg-background rounded-full overflow-hidden">
              <div className="h-full bg-neon-yellow" style={{ width: "87%" }} />
            </div>
          </div>
        </div>
      </Card>

      {/* Emergency Detection */}
      <Card className="p-6 bg-gradient-to-br from-neon-red/20 to-transparent backdrop-blur-md border-neon-red/50 shadow-neon-red">
        <h2 className="text-xl font-bold mb-4 text-neon-red flex items-center gap-2">
          🚑 Emergency Vehicle Detection
        </h2>
        <div className="space-y-4">
          <div className="p-4 bg-background/50 rounded-lg border border-neon-red/30">
            <div className="flex justify-between items-center">
              <span className="font-bold">Detection Method</span>
              <Badge className="bg-neon-red/20 text-neon-red border-neon-red/50">Audio + Visual</Badge>
            </div>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-red/30">
            <div className="flex justify-between items-center">
              <span className="font-bold">Priority Override</span>
              <Badge className="bg-neon-green/20 text-neon-green border-neon-green/50">Enabled</Badge>
            </div>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-red/30">
            <div className="flex justify-between items-center">
              <span className="font-bold">Override Duration</span>
              <span className="text-neon-cyan font-mono">20 seconds</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Algorithm Details */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30">
        <h2 className="text-xl font-bold mb-4 text-neon-cyan">Adaptive Algorithm Logic</h2>
        <div className="space-y-3 font-mono text-sm">
          <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
            <span className="text-neon-purple">if</span> <span className="text-foreground">(vehicleCount &gt; threshold)</span>
          </div>
          <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30 ml-6">
            <span className="text-neon-cyan">greenTime</span> = baseTime + (vehicleCount * timePerVehicle)
          </div>
          <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
            <span className="text-neon-purple">if</span> <span className="text-foreground">(emergencyDetected)</span>
          </div>
          <div className="p-3 bg-background/50 rounded-lg border border-neon-red/30 ml-6">
            <span className="text-neon-red">activateEmergencyMode()</span>
          </div>
          <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
            <span className="text-neon-purple">else</span>
          </div>
          <div className="p-3 bg-background/50 rounded-lg border border-neon-green/30 ml-6">
            <span className="text-neon-green">runAdaptiveLogic()</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
