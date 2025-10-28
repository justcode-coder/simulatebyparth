import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Download, Save, FileText } from "lucide-react";
import { toast } from "sonner";

const sessionData = [
  { time: "12:03:10", road: "Road A", count: 8, duration: 25, emergency: "No" },
  { time: "12:03:35", road: "Road B", count: 5, duration: 20, emergency: "No" },
  { time: "12:04:00", road: "Road A", count: 12, duration: 30, emergency: "No" },
  { time: "12:04:30", road: "Road B", count: 3, duration: 18, emergency: "Yes" },
  { time: "12:05:00", road: "Road A", count: 6, duration: 22, emergency: "No" },
];

export const DataLogging = () => {
  const handleExport = (format: string) => {
    toast.success(`Exporting data as ${format}...`, {
      style: {
        background: "hsl(var(--card))",
        border: "1px solid hsl(var(--neon-cyan))",
        color: "hsl(var(--foreground))",
      },
    });
  };

  return (
    <div className="space-y-6">
      {/* Actions */}
      <div className="flex gap-4 flex-wrap">
        <Button
          onClick={() => handleExport("session")}
          className="bg-gradient-to-r from-neon-cyan/20 to-neon-purple/20 border-2 border-neon-cyan/50 hover:shadow-neon-cyan hover:scale-105 transition-all duration-300"
        >
          <Save className="mr-2 h-5 w-5 text-neon-cyan" />
          Save Current Session
        </Button>
        <Button
          onClick={() => handleExport("CSV")}
          className="bg-gradient-to-r from-neon-purple/20 to-neon-magenta/20 border-2 border-neon-purple/50 hover:shadow-neon-purple hover:scale-105 transition-all duration-300"
        >
          <Download className="mr-2 h-5 w-5 text-neon-purple" />
          Export CSV
        </Button>
        <Button
          onClick={() => handleExport("PDF")}
          className="bg-gradient-to-r from-neon-magenta/20 to-neon-red/20 border-2 border-neon-magenta/50 hover:scale-105 transition-all duration-300"
        >
          <FileText className="mr-2 h-5 w-5 text-neon-magenta" />
          Export PDF
        </Button>
      </div>

      {/* Current Session Data */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30">
        <h2 className="text-xl font-bold mb-4 text-neon-cyan">Current Session Data</h2>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-neon-cyan/30">
                <TableHead className="text-neon-cyan">Time</TableHead>
                <TableHead className="text-neon-cyan">Road</TableHead>
                <TableHead className="text-neon-cyan">Vehicle Count</TableHead>
                <TableHead className="text-neon-cyan">Green Duration (s)</TableHead>
                <TableHead className="text-neon-cyan">Emergency Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {sessionData.map((row, i) => (
                <TableRow key={i} className="border-neon-cyan/10 hover:bg-neon-cyan/5">
                  <TableCell className="font-mono text-sm">{row.time}</TableCell>
                  <TableCell className={row.road === "Road A" ? "text-neon-cyan" : "text-neon-purple"}>
                    {row.road}
                  </TableCell>
                  <TableCell className="font-bold">{row.count}</TableCell>
                  <TableCell>{row.duration}s</TableCell>
                  <TableCell>
                    <span className={`px-2 py-1 rounded text-xs ${
                      row.emergency === "Yes" 
                        ? "bg-neon-red/20 text-neon-red border border-neon-red/50" 
                        : "bg-neon-green/20 text-neon-green border border-neon-green/50"
                    }`}>
                      {row.emergency}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </Card>

      {/* Session Summary */}
      <Card className="p-6 bg-gradient-to-br from-neon-purple/10 to-neon-magenta/10 backdrop-blur-md border-neon-purple/30">
        <h2 className="text-xl font-bold mb-4 text-neon-purple">Session Summary</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 bg-background/50 rounded-lg border border-neon-cyan/30 text-center">
            <p className="text-2xl font-bold text-neon-cyan">127</p>
            <p className="text-xs text-muted-foreground mt-1">Total Vehicles</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-purple/30 text-center">
            <p className="text-2xl font-bold text-neon-purple">24.3s</p>
            <p className="text-xs text-muted-foreground mt-1">Avg Wait Time</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-magenta/30 text-center">
            <p className="text-2xl font-bold text-neon-magenta">3</p>
            <p className="text-xs text-muted-foreground mt-1">Emergencies</p>
          </div>
          <div className="p-4 bg-background/50 rounded-lg border border-neon-green/30 text-center">
            <p className="text-2xl font-bold text-neon-green">92.8%</p>
            <p className="text-xs text-muted-foreground mt-1">Efficiency</p>
          </div>
        </div>
      </Card>
    </div>
  );
};
