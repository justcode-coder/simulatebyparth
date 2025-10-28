import { Card } from "@/components/ui/card";
import { Camera, Cpu, Wifi, Activity, ArrowRight } from "lucide-react";

export const SystemOverview = () => {
  const components = [
    { name: "ESP32-CAM", icon: Camera, color: "neon-cyan", desc: "Live video capture" },
    { name: "YOLOv8 AI", icon: Cpu, color: "neon-purple", desc: "Object detection" },
    { name: "Python Logic", icon: Activity, color: "neon-magenta", desc: "Traffic algorithm" },
    { name: "Arduino Mega", icon: Wifi, color: "neon-yellow", desc: "Signal control" },
  ];

  return (
    <div className="space-y-6">
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30">
        <h2 className="text-2xl font-bold mb-6 text-center text-neon-cyan">System Architecture & Data Flow</h2>
        
        {/* Flow Diagram */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          {components.map((comp, index) => {
            const Icon = comp.icon;
            return (
              <div key={comp.name} className="flex items-center gap-4">
                <Card className={`p-6 bg-gradient-to-br from-${comp.color}/20 to-transparent backdrop-blur-md border-${comp.color}/50 hover:scale-110 transition-all duration-300 min-w-[200px]`}>
                  <div className="text-center">
                    <div className="relative inline-block mb-3">
                      <Icon className={`h-12 w-12 text-${comp.color} animate-float`} />
                      <div className={`absolute inset-0 blur-xl bg-${comp.color}/30 animate-glow`} />
                    </div>
                    <h3 className={`font-bold text-lg text-${comp.color} mb-1`}>{comp.name}</h3>
                    <p className="text-xs text-muted-foreground">{comp.desc}</p>
                  </div>
                </Card>
                {index < components.length - 1 && (
                  <ArrowRight className="h-8 w-8 text-neon-cyan animate-pulse" />
                )}
              </div>
            );
          })}
        </div>
      </Card>

      {/* Data Flow Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-purple/30">
          <h3 className="text-xl font-bold mb-4 text-neon-purple">Input Pipeline</h3>
          <div className="space-y-3 font-mono text-sm">
            <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
              <span className="text-neon-cyan">1.</span> ESP32-CAM captures video stream
            </div>
            <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
              <span className="text-neon-cyan">2.</span> Frames sent via WiFi to Flask server
            </div>
            <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
              <span className="text-neon-cyan">3.</span> YOLOv8s detects and classifies vehicles
            </div>
            <div className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30">
              <span className="text-neon-cyan">4.</span> SORT tracker maintains vehicle IDs
            </div>
          </div>
        </Card>

        <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-magenta/30">
          <h3 className="text-xl font-bold mb-4 text-neon-magenta">Output Pipeline</h3>
          <div className="space-y-3 font-mono text-sm">
            <div className="p-3 bg-background/50 rounded-lg border border-neon-purple/30">
              <span className="text-neon-purple">1.</span> Python calculates signal timings
            </div>
            <div className="p-3 bg-background/50 rounded-lg border border-neon-purple/30">
              <span className="text-neon-purple">2.</span> Decision sent via Serial to Arduino
            </div>
            <div className="p-3 bg-background/50 rounded-lg border border-neon-purple/30">
              <span className="text-neon-purple">3.</span> Arduino controls traffic LED signals
            </div>
            <div className="p-3 bg-background/50 rounded-lg border border-neon-purple/30">
              <span className="text-neon-purple">4.</span> Real-time feedback to dashboard
            </div>
          </div>
        </Card>
      </div>

      {/* Technical Specs */}
      <Card className="p-6 bg-gradient-to-br from-neon-cyan/10 to-neon-purple/10 backdrop-blur-md border-neon-cyan/30">
        <h3 className="text-xl font-bold mb-4 text-center text-neon-cyan">Technical Specifications</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-cyan/30">
            <p className="text-2xl font-bold text-neon-cyan">640x480</p>
            <p className="text-xs text-muted-foreground mt-1">Camera Resolution</p>
          </div>
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-purple/30">
            <p className="text-2xl font-bold text-neon-purple">27 FPS</p>
            <p className="text-xs text-muted-foreground mt-1">AI Inference Speed</p>
          </div>
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-magenta/30">
            <p className="text-2xl font-bold text-neon-magenta">41ms</p>
            <p className="text-xs text-muted-foreground mt-1">Frame Time</p>
          </div>
          <div className="text-center p-4 bg-background/50 rounded-lg border border-neon-green/30">
            <p className="text-2xl font-bold text-neon-green">9600</p>
            <p className="text-xs text-muted-foreground mt-1">Baud Rate</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
