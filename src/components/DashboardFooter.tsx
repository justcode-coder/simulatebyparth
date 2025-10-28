export const DashboardFooter = () => {
  return (
    <footer className="border-t border-neon-cyan/20 backdrop-blur-md bg-card/40 mt-12">
      <div className="container mx-auto px-4 py-6">
        <div className="text-center">
          <p className="text-sm font-mono">
            <span className="text-neon-cyan animate-pulse">Made by Parth</span>
            {" | "}
            <span className="text-neon-purple">SimulATE v1.0</span>
            {" | "}
            <span className="text-neon-magenta">YOLOv8s + SORT</span>
          </p>
          <div className="mt-2 flex justify-center gap-4 text-xs text-muted-foreground">
            <span>ESP32-CAM</span>
            <span>•</span>
            <span>Arduino Mega</span>
            <span>•</span>
            <span>Flask Backend</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
