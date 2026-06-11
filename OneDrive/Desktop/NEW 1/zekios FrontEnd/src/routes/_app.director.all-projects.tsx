// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/director/all-projects")({
  component: AllProjects,
});

const PROJECTS = [
  { id: "S001", student: "Alex Johnson", department: "Computer Science", title: "AI Study Companion", stage: "MVP", status: "Accepted", updated: "2025-05-20" },
  { id: "S002", student: "Maria Lopez", department: "Engineering", title: "Solar Microgrid", stage: "Financial", status: "Under Review", updated: "2025-05-18" },
  { id: "S003", student: "Sam Brown", department: "Science", title: "Smart Greenhouse", stage: "Proposal", status: "Needs Revision", updated: "2025-05-10" },
  { id: "S004", student: "Lina Park", department: "Design", title: "Inclusive UI Kit", stage: "Proposal", status: "Pending", updated: "2025-05-05" },
];

function AllProjects() {
  const [q, setQ] = useState("");
  const [dept, setDept] = useState("All");
  const [sel, setSel] = useState(null);
  const filtered = useMemo(() => PROJECTS.filter(p =>
    (dept === "All" || p.department === dept) &&
    (p.title.toLowerCase().includes(q.toLowerCase()) || p.student.toLowerCase().includes(q.toLowerCase()))
  ), [q, dept]);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">All Projects</h1>
      <div className="flex gap-3 mb-4">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search…"
          className="flex-1 px-3 py-2 rounded-lg border border-border bg-card text-sm" />
        <select value={dept} onChange={(e) => setDept(e.target.value)}
          className="px-3 py-2 rounded-lg border border-border bg-card text-sm">
          {["All", "Computer Science", "Engineering", "Business", "Design", "Science"].map(d => <option key={d}>{d}</option>)}
        </select>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr>{["Student", "ID", "Dept", "Title", "Stage", "Status", "Updated"].map(h => <th key={h} className="text-left p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id} onClick={() => setSel(p)} className="border-t border-border hover:bg-muted cursor-pointer">
                <td className="p-3">{p.student}</td>
                <td className="p-3">{p.id}</td>
                <td className="p-3">{p.department}</td>
                <td className="p-3">{p.title}</td>
                <td className="p-3">{p.stage}</td>
                <td className="p-3"><Badge status={p.status} /></td>
                <td className="p-3">{formatDate(p.updated)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={!!sel} onClose={() => setSel(null)} title={sel?.title}>
        {sel && (
          <div className="text-sm space-y-2">
            <p>{sel.student} · {sel.department}</p>
            <p>Stage: {sel.stage}</p>
            <Badge status={sel.status} />
          </div>
        )}
      </Modal>
    </div>
  );
}
