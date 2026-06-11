// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Badge from "../components/ui/Badge";
import Modal from "../components/ui/Modal";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/coordinator/evaluations")({
  component: ReviewEvaluations,
});

const MOCK = [
  { id: 1, student: "Alex Johnson", proposal: "AI Study Companion", evaluator: "Dr. Chen", score: 42, decision: "Accepted", date: "2025-05-15" },
  { id: 2, student: "Maria Lopez", proposal: "Solar Microgrid", evaluator: "Prof. Okoye", score: 35, decision: "Needs Revision", date: "2025-05-12" },
  { id: 3, student: "Sam Brown", proposal: "Smart Greenhouse", evaluator: "Dr. Chen", score: 22, decision: "Rejected", date: "2025-04-22" },
];

function ReviewEvaluations() {
  const [sel, setSel] = useState(null);
  return (
    <div>
      <h1 className="text-2xl font-bold mb-4">Evaluations</h1>
      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr>
              {["Student", "Proposal", "Evaluator", "Score", "Decision", "Date"].map(h => <th key={h} className="text-left p-3">{h}</th>)}
            </tr>
          </thead>
          <tbody>
            {MOCK.map(r => (
              <tr key={r.id} onClick={() => setSel(r)} className="border-t border-border hover:bg-muted cursor-pointer">
                <td className="p-3">{r.student}</td>
                <td className="p-3">{r.proposal}</td>
                <td className="p-3">{r.evaluator}</td>
                <td className="p-3 font-medium">{r.score}/55</td>
                <td className="p-3"><Badge status={r.decision} /></td>
                <td className="p-3">{formatDate(r.date)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={!!sel} onClose={() => setSel(null)} title={sel?.proposal}>
        {sel && (
          <div className="space-y-2 text-sm">
            <p><span className="text-muted-foreground">Student:</span> {sel.student}</p>
            <p><span className="text-muted-foreground">Evaluator:</span> {sel.evaluator}</p>
            <p><span className="text-muted-foreground">Score:</span> {sel.score}/55</p>
            <Badge status={sel.decision} />
          </div>
        )}
      </Modal>
    </div>
  );
}
