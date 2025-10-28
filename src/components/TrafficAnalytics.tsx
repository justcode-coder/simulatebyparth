import { Card } from "@/components/ui/card";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

const lineData = [
  { time: "10:00", roadA: 12, roadB: 8 },
  { time: "10:05", roadA: 15, roadB: 10 },
  { time: "10:10", roadA: 8, roadB: 14 },
  { time: "10:15", roadA: 18, roadB: 7 },
  { time: "10:20", roadA: 10, roadB: 12 },
  { time: "10:25", roadA: 14, roadB: 9 },
];

const barData = [
  { cycle: "Cycle 1", green: 25, red: 35 },
  { cycle: "Cycle 2", green: 30, red: 30 },
  { cycle: "Cycle 3", green: 20, red: 40 },
  { cycle: "Cycle 4", green: 28, red: 32 },
];

const pieData = [
  { name: "Cars", value: 45 },
  { name: "Buses", value: 15 },
  { name: "Trucks", value: 20 },
  { name: "Bikes", value: 20 },
];

const COLORS = ["hsl(var(--neon-cyan))", "hsl(var(--neon-purple))", "hsl(var(--neon-magenta))", "hsl(var(--neon-yellow))"];

export const TrafficAnalytics = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Line Chart */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-cyan/30 shadow-neon-cyan">
        <h2 className="text-xl font-bold mb-4 text-neon-cyan">Vehicle Counts Over Time</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={lineData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))", 
                border: "1px solid hsl(var(--neon-cyan))",
                borderRadius: "8px"
              }} 
            />
            <Legend />
            <Line type="monotone" dataKey="roadA" stroke="hsl(var(--neon-cyan))" strokeWidth={3} name="Road A" />
            <Line type="monotone" dataKey="roadB" stroke="hsl(var(--neon-purple))" strokeWidth={3} name="Road B" />
          </LineChart>
        </ResponsiveContainer>
      </Card>

      {/* Bar Chart */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-purple/30 shadow-neon-purple">
        <h2 className="text-xl font-bold mb-4 text-neon-purple">Signal Duration Per Cycle</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={barData}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="cycle" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))", 
                border: "1px solid hsl(var(--neon-purple))",
                borderRadius: "8px"
              }} 
            />
            <Legend />
            <Bar dataKey="green" fill="hsl(var(--neon-green))" name="Green Duration (s)" />
            <Bar dataKey="red" fill="hsl(var(--neon-red))" name="Red Duration (s)" />
          </BarChart>
        </ResponsiveContainer>
      </Card>

      {/* Pie Chart */}
      <Card className="p-6 bg-card/40 backdrop-blur-md border-neon-magenta/30">
        <h2 className="text-xl font-bold mb-4 text-neon-magenta">Vehicle Type Distribution</h2>
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={pieData}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
            >
              {pieData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip 
              contentStyle={{ 
                backgroundColor: "hsl(var(--card))", 
                border: "1px solid hsl(var(--neon-magenta))",
                borderRadius: "8px"
              }} 
            />
          </PieChart>
        </ResponsiveContainer>
      </Card>

      {/* Stats */}
      <Card className="p-6 bg-gradient-to-br from-neon-yellow/10 to-transparent backdrop-blur-md border-neon-yellow/30">
        <h2 className="text-xl font-bold mb-4 text-neon-yellow">Key Metrics</h2>
        <div className="space-y-4">
          <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-neon-cyan/30">
            <span className="text-muted-foreground">Average Wait Time</span>
            <span className="text-2xl font-bold text-neon-cyan">23.5s</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-neon-purple/30">
            <span className="text-muted-foreground">Total Vehicles Today</span>
            <span className="text-2xl font-bold text-neon-purple">1,247</span>
          </div>
          <div className="flex justify-between items-center p-4 bg-background/50 rounded-lg border border-neon-green/30">
            <span className="text-muted-foreground">AI Efficiency Score</span>
            <span className="text-2xl font-bold text-neon-green">94.3%</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
