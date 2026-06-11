// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/coordinator/financial")({
  component: ReviewFinancial,
});

const MOCK = [
  { id: 1, student: "Alex Johnson", title: "AI Study Companion", budget: "120,000 ETB", date: "2025-05-20", status: "Pending" },
  { id: 2, student: "Maria Lopez", title: "Solar Microgrid", budget: "850,000 ETB", date: "2025-05-15", status: "Under Review" },
];

function ReviewFinancial() {
  const [sel, setSel] = useState(null);
  const [feedback, setFeedback] = useState("");
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Financial Reviews</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {MOCK.map(f => (
          <div key={f.id} className="bg-card rounded-lg border border-border shadow-card p-4">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold">{f.title}</h3>
              <Badge status={f.status} />
            </div>
            <p className="text-xs text-muted-foreground">{f.student} · {formatDate(f.date)}</p>
            <p className="text-sm mt-2">Budget: <span className="font-medium">{f.budget}</span></p>
            <Button size="sm" variant="outline" className="mt-3" onClick={() => setSel(f)}>Review</Button>
          </div>
        ))}
      </div>
      <Modal isOpen={!!sel} onClose={() => setSel(null)} title={sel?.title}>
        {sel && (
          <div className="space-y-3 text-sm">
            <p><span className="text-muted-foreground">Student:</span> {sel.student}</p>
            <p><span className="text-muted-foreground">Budget:</span> {sel.budget}</p>
            <Input label="Feedback" type="textarea" value={feedback} onChange={(e) => setFeedback(e.target.value)} />
            <div className="flex gap-2">
              <Button variant="primary" size="sm">Approve</Button>
              <Button variant="outline" size="sm">Request Edits</Button>
              <Button variant="danger" size="sm">Reject</Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
