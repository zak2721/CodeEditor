// @ts-nocheck
import { useState } from "react";
import { Star } from "lucide-react";
import Button from "../ui/Button";
import Input from "../ui/Input";

const DEFAULT_CRITERIA = [
  "Innovation & Originality", "Technical Feasibility", "Market Potential",
  "Social Impact", "Team Capability", "Clarity of Problem",
  "Quality of Solution", "Resource Planning", "Sustainability",
  "Scalability", "Alignment with University Mission",
];

function StarRow({ value, onChange }) {
  return (
    <div className="flex gap-1">
      {[1, 2, 3, 4, 5].map(n => (
        <button type="button" key={n} onClick={() => onChange(n)}>
          <Star className={`w-5 h-5 ${n <= value ? "fill-accent text-accent" : "text-muted-foreground"}`} />
        </button>
      ))}
    </div>
  );
}

export default function EvaluationForm({ criteria = DEFAULT_CRITERIA, onSubmit, isLoading, mode = "proposal" }) {
  const [scores, setScores] = useState(criteria.reduce((acc, c) => ({ ...acc, [c]: 0 }), {}));
  const [mvpScore, setMvpScore] = useState(0);
  const [decision, setDecision] = useState("");
  const [rejectReason, setRejectReason] = useState("");
  const [comments, setComments] = useState("");

  const total = Object.values(scores).reduce((a, b) => a + b, 0);

  const submit = (e) => {
    e.preventDefault();
    if (!decision) return alert("Please select a decision");
    if (mode === "proposal") {
      onSubmit({ scores, total, decision, rejectReason, comments });
    } else {
      onSubmit({ score: mvpScore, decision, rejectReason, comments });
    }
  };

  const decisions = mode === "proposal"
    ? ["Accept", "Reject", "Needs Revision"]
    : ["Passed to Incubation", "Rejected", "Needs Improvement"];

  return (
    <form onSubmit={submit} className="space-y-5">
      {mode === "proposal" ? (
        <div className="bg-card rounded-lg border border-border p-4">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">Scoring Criteria</h4>
            <span className="text-sm font-medium">Total: <span className="text-primary text-lg font-bold">{total}</span> / 55</span>
          </div>
          <div className="space-y-3">
            {criteria.map(c => (
              <div key={c} className="flex items-center justify-between gap-4">
                <span className="text-sm">{c}</span>
                <StarRow value={scores[c] || 0} onChange={(v) => setScores(s => ({ ...s, [c]: v }))} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <Input label="MVP Score (out of 10)" type="number" min={0} max={10}
          value={mvpScore} onChange={(e) => setMvpScore(Number(e.target.value))} required />
      )}

      <div>
        <label className="text-sm font-medium block mb-2">Decision</label>
        <div className="flex flex-wrap gap-3">
          {decisions.map(d => (
            <label key={d} className="flex items-center gap-2 text-sm cursor-pointer">
              <input type="radio" name="decision" value={d} checked={decision === d}
                onChange={(e) => setDecision(e.target.value)} />
              {d}
            </label>
          ))}
        </div>
      </div>

      {(decision === "Reject" || decision === "Rejected") && (
        <Input label="Rejection Reason" type="textarea" value={rejectReason}
          onChange={(e) => setRejectReason(e.target.value)} required />
      )}

      <Input label="Comments" type="textarea" value={comments} onChange={(e) => setComments(e.target.value)} />

      <Button type="submit" variant="primary" loading={isLoading}>Submit Evaluation</Button>
    </form>
  );
}
