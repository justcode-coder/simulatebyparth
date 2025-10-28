import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Github, Mail, Linkedin, Award } from "lucide-react";

export const About = () => {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Hero Section */}
      <Card className="p-8 bg-gradient-to-br from-neon-cyan/20 via-neon-purple/20 to-neon-magenta/20 backdrop-blur-md border-neon-cyan/50 shadow-neon-cyan relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 animate-pulse" />
        <div className="relative z-10 text-center">
          <h1 className="text-5xl font-bold mb-4 bg-gradient-neon bg-clip-text text-transparent animate-flicker">
            SimulATE
          </h1>
          <p className="text-2xl text-neon-cyan mb-2">AI-Powered Adaptive Traffic Signal Simulator</p>
          <p className="text-lg text-muted-foreground mb-6">
            Revolutionizing urban traffic management with intelligent automation
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <Badge className="py-2 px-4 bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50 text-base">
              YOLOv8s
            </Badge>
            <Badge className="py-2 px-4 bg-neon-purple/20 text-neon-purple border-neon-purple/50 text-base">
              SORT Tracking
            </Badge>
            <Badge className="py-2 px-4 bg-neon-magenta/20 text-neon-magenta border-neon-magenta/50 text-base">
              ESP32-CAM
            </Badge>
            <Badge className="py-2 px-4 bg-neon-green/20 text-neon-green border-neon-green/50 text-base">
              Arduino Mega
            </Badge>
          </div>
        </div>
      </Card>

      {/* Creator Card */}
      <Card className="p-8 bg-card/40 backdrop-blur-md border-neon-purple/30">
        <div className="text-center mb-6">
          <div className="relative inline-block mb-4">
            <div className="h-32 w-32 rounded-full bg-gradient-to-br from-neon-cyan to-neon-purple mx-auto flex items-center justify-center text-6xl font-bold text-background">
              P
            </div>
            <div className="absolute inset-0 blur-2xl bg-gradient-neon opacity-50 animate-glow" />
          </div>
          <h2 className="text-3xl font-bold text-neon-cyan mb-2">Created by Parth</h2>
          <p className="text-muted-foreground">AI & IoT Engineer | Smart City Innovator</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div className="p-4 bg-background/50 rounded-lg border border-neon-cyan/30">
            <Award className="h-8 w-8 text-neon-cyan mb-2 animate-pulse" />
            <h3 className="font-bold text-foreground mb-1">Innovation</h3>
            <p className="text-sm text-muted-foreground">
              Pioneering adaptive traffic control using real-time AI detection
            </p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-purple/30">
            <Award className="h-8 w-8 text-neon-purple mb-2 animate-pulse" />
            <h3 className="font-bold text-foreground mb-1">Technology</h3>
            <p className="text-sm text-muted-foreground">
              Combining computer vision with embedded systems for smart cities
            </p>
          </div>
        </div>
      </Card>

      {/* Technical Specifications */}
      <Card className="p-8 bg-card/40 backdrop-blur-md border-neon-magenta/30">
        <h2 className="text-2xl font-bold mb-6 text-neon-magenta">Technical Specifications</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-background/50 rounded-lg border border-neon-cyan/30">
            <h3 className="font-bold text-neon-cyan mb-2">Hardware</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• ESP32-CAM (OV2640) - Video Capture</li>
              <li>• Arduino Mega 2560 - Signal Control</li>
              <li>• LED Traffic Signals (R/Y/G)</li>
              <li>• USB Serial Communication</li>
            </ul>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-purple/30">
            <h3 className="font-bold text-neon-purple mb-2">Software</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Python Flask Backend</li>
              <li>• YOLOv8s Object Detection</li>
              <li>• SORT Multi-Object Tracking</li>
              <li>• OpenCV Image Processing</li>
            </ul>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-magenta/30">
            <h3 className="font-bold text-neon-magenta mb-2">AI Features</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• Real-time vehicle detection</li>
              <li>• Emergency vehicle priority</li>
              <li>• Adaptive timing algorithm</li>
              <li>• Fairness-based switching</li>
            </ul>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-green/30">
            <h3 className="font-bold text-neon-green mb-2">Performance</h3>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>• 27 FPS Inference Speed</li>
              <li>• 98.5% Detection Accuracy</li>
              <li>• 41ms Average Frame Time</li>
              <li>• Real-time Response</li>
            </ul>
          </div>
        </div>
      </Card>

      {/* Version & Contact */}
      <Card className="p-6 bg-gradient-to-r from-neon-cyan/10 to-neon-purple/10 backdrop-blur-md border-neon-cyan/30">
        <div className="text-center">
          <p className="text-4xl font-bold text-neon-cyan mb-2">v1.0</p>
          <p className="text-muted-foreground mb-4">Initial Release - 2025</p>
          <div className="flex justify-center gap-4">
            <a href="#" className="p-3 bg-background/50 rounded-lg border border-neon-cyan/30 hover:scale-110 transition-transform">
              <Github className="h-6 w-6 text-neon-cyan" />
            </a>
            <a href="#" className="p-3 bg-background/50 rounded-lg border border-neon-purple/30 hover:scale-110 transition-transform">
              <Mail className="h-6 w-6 text-neon-purple" />
            </a>
            <a href="#" className="p-3 bg-background/50 rounded-lg border border-neon-magenta/30 hover:scale-110 transition-transform">
              <Linkedin className="h-6 w-6 text-neon-magenta" />
            </a>
          </div>
        </div>
      </Card>
    </div>
  );
};
