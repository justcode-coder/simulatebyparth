import { 
  Monitor, 
  BarChart3, 
  Gamepad2, 
  GitBranch, 
  Activity, 
  Database, 
  Brain, 
  Settings as SettingsIcon, 
  Info 
} from "lucide-react";
import { Button } from "@/components/ui/button";

interface DashboardTabsProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const DashboardTabs = ({ activeTab, setActiveTab }: DashboardTabsProps) => {
  const tabs = [
    { id: "monitor", label: "Traffic Monitor", icon: Monitor },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "control", label: "Manual Control", icon: Gamepad2 },
    { id: "overview", label: "System Overview", icon: GitBranch },
    { id: "health", label: "System Health", icon: Activity },
    { id: "logging", label: "Data Logging", icon: Database },
    { id: "ai", label: "AI Visualizer", icon: Brain },
    { id: "settings", label: "Settings", icon: SettingsIcon },
    { id: "about", label: "About", icon: Info },
  ];

  return (
    <nav className="border-b border-neon-purple/20 backdrop-blur-md bg-card/30">
      <div className="container mx-auto px-4">
        <div className="flex gap-2 overflow-x-auto py-2">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <Button
                key={tab.id}
                variant={isActive ? "default" : "ghost"}
                onClick={() => setActiveTab(tab.id)}
                className={`
                  relative flex items-center gap-2 px-4 py-2 whitespace-nowrap transition-all duration-300
                  ${isActive 
                    ? "bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 text-foreground shadow-neon-cyan border border-neon-cyan/50" 
                    : "hover:bg-card/50 hover:text-neon-cyan text-muted-foreground"
                  }
                `}
              >
                <Icon className={`h-4 w-4 ${isActive ? "animate-pulse" : ""}`} />
                <span className="text-sm font-medium">{tab.label}</span>
                {isActive && (
                  <div className="absolute inset-0 bg-gradient-neon opacity-10 blur-xl animate-glow" />
                )}
              </Button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
