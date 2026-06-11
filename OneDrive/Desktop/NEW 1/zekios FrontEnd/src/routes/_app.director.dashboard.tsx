// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { BarChart, Bar, PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend, XAxis, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_app/director/dashboard")({
  component: DirectorDashboard,
});

const STATS = [
  { label: "Total Innovators", value: 124 },
  { label: "Proposals This Month", value: 18 },
  { label: "MVPs Passed", value: 12 },
  { label: "Financial Approved", value: 7 },
];
const DEPT = [
  { dept: "CS", count: 14 }, { dept: "Eng", count: 11 },
  { dept: "Bus", count: 7 }, { dept: "Design", count: 4 }, { dept: "Sci", count: 9 },
];
const STATUS = [
  { name: "Accepted", value: 22, color: "#10b981" },
  { name: "Under Review", value: 14, color: "#3b82f6" },
  { name: "Needs Revision", value: 6, color: "#f59e0b" },
  { name: "Rejected", value: 5, color: "#ef4444" },
];

function DirectorDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Director Overview</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="bg-card rounded-lg border border-border shadow-card p-4">
            <p className="text-xs uppercase text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-semibold mt-1">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card rounded-lg border border-border shadow-card p-5">
          <h3 className="font-semibold mb-3">Proposals by Department</h3>
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={DEPT}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="dept" /><YAxis /><Tooltip /><Legend />
              <Bar dataKey="count" fill="#1E3A5F" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-lg border border-border shadow-card p-5">
          <h3 className="font-semibold mb-3">Status Distribution</h3>
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={STATUS} dataKey="value" nameKey="name" innerRadius={50} outerRadius={90}>
                {STATUS.map((s, i) => <Cell key={i} fill={s.color} />)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
