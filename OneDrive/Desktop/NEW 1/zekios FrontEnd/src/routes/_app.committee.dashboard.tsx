// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/committee/dashboard")({
  component: CommitteeDashboard,
});

const ASSIGNED = [
  { id: "p-1", student: "Alex Johnson", title: "AI-Powered Study Companion", department: "Computer Science", date: "2025-05-10", status: "Pending" },
  { id: "p-2", student: "Maria Lopez", title: "Sustainable Campus Energy", department: "Engineering", date: "2025-04-22", status: "Under Review" },
  { id: "p-3", student: "Sam Brown", title: "Smart Greenhouse", department: "Science", date: "2025-03-05", status: "Accepted" },
];

function CommitteeDashboard() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? ASSIGNED : ASSIGNED.filter(a => (filter === "Evaluated" ? a.status !== "Pending" && a.status !== "Under Review" : a.status === filter));
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Assigned Proposals</h1>
        <select value={filter} onChange={(e) => setFilter(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-card text-sm">
          {["All", "Pending", "Evaluated"].map(o => <option key={o}>{o}</option>)}
        </select>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {visible.map(p => (
          <div key={p.id} className="bg-card rounded-lg border border-border shadow-card p-4 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold">{p.title}</h3>
              <Badge status={p.status} />
            </div>
            <p className="text-xs text-muted-foreground">{p.student} · {p.department} · {formatDate(p.date)}</p>
            <Link to="/committee/evaluate/$id" params={{ id: p.id }} className="mt-4">
              <Button size="sm" variant="primary">Evaluate</Button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
