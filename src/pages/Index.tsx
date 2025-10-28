import { useState } from "react";
import { DashboardHeader } from "@/components/DashboardHeader";
import { DashboardTabs } from "@/components/DashboardTabs";
import { TrafficMonitor } from "@/components/TrafficMonitor";
import { TrafficAnalytics } from "@/components/TrafficAnalytics";
import { ManualControl } from "@/components/ManualControl";
import { SystemOverview } from "@/components/SystemOverview";
import { SystemHealth } from "@/components/SystemHealth";
import { DataLogging } from "@/components/DataLogging";
import { AIVisualizer } from "@/components/AIVisualizer";
import { Settings } from "@/components/Settings";
import { About } from "@/components/About";
import { DashboardFooter } from "@/components/DashboardFooter";

const Index = () => {
  const [activeTab, setActiveTab] = useState("monitor");

  const renderContent = () => {
    switch (activeTab) {
      case "monitor":
        return <TrafficMonitor />;
      case "analytics":
        return <TrafficAnalytics />;
      case "control":
        return <ManualControl />;
      case "overview":
        return <SystemOverview />;
      case "health":
        return <SystemHealth />;
      case "logging":
        return <DataLogging />;
      case "ai":
        return <AIVisualizer />;
      case "settings":
        return <Settings />;
      case "about":
        return <About />;
      default:
        return <TrafficMonitor />;
    }
  };

  return (
    <div className="min-h-screen bg-background overflow-hidden relative">
      {/* Animated Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-background via-card to-background">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_hsl(var(--neon-cyan)/0.1),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,_hsl(var(--neon-purple)/0.1),transparent_50%)]" />
      </div>

      {/* Content */}
      <div className="relative z-10">
        <DashboardHeader />
        <DashboardTabs activeTab={activeTab} setActiveTab={setActiveTab} />
        <main className="container mx-auto px-4 py-6">
          {renderContent()}
        </main>
        <DashboardFooter />
      </div>
    </div>
  );
};

export default Index;
