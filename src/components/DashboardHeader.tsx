import { Activity } from "lucide-react";

export const DashboardHeader = () => {
  return (
    <header className="border-b border-neon-cyan/20 backdrop-blur-md bg-card/40">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Activity className="h-10 w-10 text-neon-cyan animate-pulse" />
              <div className="absolute inset-0 blur-xl bg-neon-cyan/30 animate-glow" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-neon bg-clip-text text-transparent animate-flicker">
                SimulATE
              </h1>
              <p className="text-sm text-muted-foreground">
                AI-Powered Adaptive Traffic Signal Simulator
              </p>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="text-right">
              <p className="text-xs text-muted-foreground">Version</p>
              <p className="text-sm font-mono text-neon-cyan">v1.0</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-muted-foreground">AI Engine</p>
              <p className="text-sm font-mono text-neon-purple">YOLOv8s + SORT</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="h-2 w-2 bg-neon-green rounded-full animate-pulse shadow-neon-cyan" />
              <span className="text-xs text-neon-green">System Online</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
