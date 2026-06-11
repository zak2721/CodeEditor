// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import Badge from "../components/ui/Badge";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/student/feedback")({
  component: FeedbackView,
});

const CRITERIA = ["Innovation & Originality","Technical Feasibility","Market Potential","Social Impact","Team Capability","Clarity of Problem","Quality of Solution","Resource Planning","Sustainability","Scalability","Alignment with University Mission"];

const MOCK = [
  {
    evaluator: "Dr. Sarah Chen", date: "2025-05-15", decision: "Accepted",
    comments: "Strong proposal with clear vision. Move to MVP phase.",
    scores: CRITERIA.map((c, i) => ({ c, s: ((i % 3) + 3) })),
  },
  {
    evaluator: "Prof. Daniel Okoye", date: "2025-04-20", decision: "Needs Revision",
    comments: "Strengthen the financial model and add a competitive analysis.",
    scores: CRITERIA.map((c, i) => ({ c, s: ((i + 1) % 4) + 2 })),
  },
];

function FeedbackView() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Feedback</h1>
      {MOCK.map((m, i) => {
        const total = m.scores.reduce((a, b) => a + b.s, 0);
        return (
          <div key={i} className="bg-card rounded-lg border border-border shadow-card p-5">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-semibold">{m.evaluator}</p>
                <p className="text-xs text-muted-foreground">{formatDate(m.date)}</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-sm">Total: <span className="font-bold text-primary">{total}</span>/55</span>
                <Badge status={m.decision} />
              </div>
            </div>
            <table className="w-full text-sm border-t border-border">
              <thead>
                <tr className="text-left text-xs text-muted-foreground">
                  <th className="py-2">Criterion</th>
                  <th className="py-2 w-16 text-right">Score</th>
                </tr>
              </thead>
              <tbody>
                {m.scores.map(s => (
                  <tr key={s.c} className="border-t border-border">
                    <td className="py-1.5">{s.c}</td>
                    <td className="py-1.5 text-right font-medium">{s.s}/5</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-sm bg-muted p-3 rounded">{m.comments}</p>
          </div>
        );
      })}
    </div>
  );
}
