// @ts-nocheck
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/student/my-proposals")({
  component: TrackProposal,
});

const MOCK = [
  { id: "p-1", title: "AI-Powered Study Companion", department: "Computer Science", date: "2025-05-10", status: "Under Review", description: "An AI tutor that adapts to each student's learning style.", comments: "Promising idea — please clarify the technical stack." },
  { id: "p-2", title: "Sustainable Campus Energy", department: "Engineering", date: "2025-04-12", status: "Accepted", description: "Solar + battery microgrid for dorms.", comments: "Excellent feasibility. Move forward to MVP." },
  { id: "p-3", title: "Smart Greenhouse", department: "Science", date: "2025-03-02", status: "Needs Revision", description: "IoT sensors for crop monitoring.", comments: "Strengthen the financial model." },
];

function TrackProposal() {
  const [selected, setSelected] = useState(null);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">My Proposals</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK.map(p => (
          <div key={p.id} className="bg-card rounded-lg border border-border shadow-card p-4 flex flex-col">
            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="font-semibold">{p.title}</h3>
              <Badge status={p.status} />
            </div>
            <p className="text-xs text-muted-foreground">{p.department} · {formatDate(p.date)}</p>
            <p className="text-sm mt-2 line-clamp-2 text-muted-foreground">{p.description}</p>
            <div className="flex gap-2 mt-4">
              <Button size="sm" variant="outline" onClick={() => setSelected(p)}>View Feedback</Button>
              <Link to="/chat" className="text-sm inline-flex items-center px-3 py-1.5 rounded-lg border border-border hover:bg-muted">Open Chat</Link>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title} size="md">
        {selected && (
          <div className="space-y-3 text-sm">
            <div className="flex gap-2 items-center">
              <Badge status={selected.status} />
              <span className="text-muted-foreground">{selected.department}</span>
            </div>
            <p>{selected.description}</p>
            <div className="bg-muted rounded-lg p-3">
              <p className="text-xs uppercase text-muted-foreground mb-1">Committee comments</p>
              <p>{selected.comments}</p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
