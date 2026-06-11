// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/_app/admin/dashboard")({
  component: AdminDashboard,
});

const STATS = [
  { label: "Students", value: 124 }, { label: "Committee", value: 12 },
  { label: "Coordinators", value: 4 }, { label: "Directors", value: 2 },
];

function AdminDashboard() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Admin</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {STATS.map(s => (
          <div key={s.label} className="bg-card rounded-lg border border-border shadow-card p-4">
            <p className="text-xs uppercase text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-semibold mt-1">{s.value}</p>
          </div>
        ))}
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link to="/admin/users" className="bg-card border border-border rounded-lg p-5 hover:bg-muted">
          <h3 className="font-semibold">Add / Manage Users</h3>
          <p className="text-sm text-muted-foreground mt-1">Create accounts and assign roles.</p>
        </Link>
        <Link to="/admin/departments" className="bg-card border border-border rounded-lg p-5 hover:bg-muted">
          <h3 className="font-semibold">Manage Departments</h3>
          <p className="text-sm text-muted-foreground mt-1">Edit departments and criteria.</p>
        </Link>
        <div className="bg-card border border-border rounded-lg p-5">
          <h3 className="font-semibold">System Logs</h3>
          <p className="text-sm text-muted-foreground mt-1">View recent activity.</p>
        </div>
      </div>
    </div>
  );
}
