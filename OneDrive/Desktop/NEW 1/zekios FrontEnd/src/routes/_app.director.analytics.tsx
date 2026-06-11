// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { LineChart, Line, BarChart, Bar, ResponsiveContainer, Tooltip, Legend, XAxis, YAxis, CartesianGrid } from "recharts";

export const Route = createFileRoute("/_app/director/analytics")({
  component: Analytics,
});

const SUB = ["Jan","Feb","Mar","Apr","May","Jun"].map((m, i) => ({ month: m, submissions: 5 + i * 3 }));
const ACC = [
  { dept: "CS", rate: 72 }, { dept: "Eng", rate: 64 },
  { dept: "Bus", rate: 50 }, { dept: "Design", rate: 80 }, { dept: "Sci", rate: 58 },
];
const TOP = [
  { title: "AI Study Companion", student: "Alex Johnson", score: 51 },
  { title: "Solar Microgrid", student: "Maria Lopez", score: 48 },
  { title: "Smart Greenhouse", student: "Sam Brown", score: 45 },
];

function Analytics() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Analytics</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-card rounded-lg border border-border shadow-card p-5">
          <h3 className="font-semibold mb-3">Submissions Over Time</h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={SUB}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="month" /><YAxis /><Tooltip />
              <Line type="monotone" dataKey="submissions" stroke="#1E3A5F" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="bg-card rounded-lg border border-border shadow-card p-5">
          <h3 className="font-semibold mb-3">Acceptance Rate by Department (%)</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={ACC}>
              <CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="dept" /><YAxis /><Tooltip />
              <Bar dataKey="rate" fill="#F59E0B" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-card p-5">
        <h3 className="font-semibold mb-3">Top Scoring Proposals</h3>
        <table className="w-full text-sm">
          <thead className="text-xs text-muted-foreground uppercase">
            <tr><th className="text-left p-2">Proposal</th><th className="text-left p-2">Student</th><th className="text-right p-2">Score</th></tr>
          </thead>
          <tbody>
            {TOP.map(t => (
              <tr key={t.title} className="border-t border-border">
                <td className="p-2">{t.title}</td><td className="p-2">{t.student}</td>
                <td className="p-2 text-right font-medium">{t.score}/55</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
