// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { Users, ListChecks, Sparkles, Coins } from "lucide-react";

export const Route = createFileRoute("/_app/coordinator/dashboard")({
  component: Dashboard,
});

const STATS = [
  { label: "Total Innovators", value: 124, icon: Users },
  { label: "Active Proposals", value: 38, icon: ListChecks },
  { label: "MVPs in Review", value: 9, icon: Sparkles },
  { label: "Financial Pending", value: 5, icon: Coins },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Coordinator Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-card rounded-lg border border-border shadow-card p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs uppercase text-muted-foreground">{label}</p>
              <Icon className="w-4 h-4 text-primary" />
            </div>
            <p className="text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/coordinator/committees" className="bg-card border border-border rounded-lg p-4 hover:bg-muted">Manage Committees</Link>
        <Link to="/coordinator/evaluations" className="bg-card border border-border rounded-lg p-4 hover:bg-muted">Review Evaluations</Link>
        <Link to="/coordinator/financial" className="bg-card border border-border rounded-lg p-4 hover:bg-muted">Review Financial</Link>
      </div>
    </div>
  );
}
