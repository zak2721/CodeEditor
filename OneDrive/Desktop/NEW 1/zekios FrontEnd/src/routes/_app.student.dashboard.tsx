// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { FileText, Sparkles, MessageSquare, ClipboardCheck } from "lucide-react";

export const Route = createFileRoute("/_app/student/dashboard")({
  component: Dashboard,
});

const STATS = [
  { label: "Proposals Submitted", value: 3, icon: FileText },
  { label: "Current Status", value: "Under Review", icon: ClipboardCheck },
  { label: "MVP Stage", value: "Not started", icon: Sparkles },
  { label: "Financial Stage", value: "Locked", icon: MessageSquare },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-lg p-6 shadow-card">
        <h1 className="text-2xl font-bold">Welcome back, Innovator</h1>
        <p className="text-sm opacity-90 mt-1">Track your proposals, MVPs, and financial submissions in one place.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {STATS.map(({ label, value, icon: Icon }) => (
          <div key={label} className="bg-card rounded-lg border border-border shadow-card p-4">
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-muted-foreground uppercase">{label}</p>
              <Icon className="w-4 h-4 text-primary" />
            </div>
            <p className="text-2xl font-semibold">{value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-card rounded-lg border border-border shadow-card p-5">
          <h3 className="font-semibold mb-3">Recent Activity</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1.5 bg-primary rounded-full" /> Proposal "AI Study Companion" entered Under Review.</li>
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1.5 bg-accent rounded-full" /> Committee feedback received on "Smart Greenhouse".</li>
            <li className="flex items-start gap-3"><span className="w-2 h-2 mt-1.5 bg-green-500 rounded-full" /> Welcome to InnovatED Hub!</li>
          </ul>
        </div>
        <div className="space-y-2">
          <Link to="/student/submit-proposal" className="block bg-primary text-primary-foreground p-4 rounded-lg text-sm font-medium hover:opacity-90">+ Submit New Proposal</Link>
          <Link to="/chat" className="block bg-card border border-border p-4 rounded-lg text-sm font-medium hover:bg-muted">Open Chat</Link>
          <Link to="/student/feedback" className="block bg-card border border-border p-4 rounded-lg text-sm font-medium hover:bg-muted">View Feedback</Link>
        </div>
      </div>
    </div>
  );
}
