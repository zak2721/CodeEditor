// @ts-nocheck
import { useState } from "react";
import { Sparkles, ChevronDown } from "lucide-react";
import Button from "../ui/Button";
import SkeletonLoader from "../ui/SkeletonLoader";
import { analyzeProposal } from "../../ai/analyzeProposal";

function Section({ title, defaultOpen = true, children }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-border last:border-0">
      <button onClick={() => setOpen(o => !o)} className="w-full flex items-center justify-between py-3 text-left">
        <span className="font-medium text-sm">{title}</span>
        <ChevronDown className={`w-4 h-4 transition ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <div className="pb-4 text-sm">{children}</div>}
    </div>
  );
}

export default function ProposalAIPanel({ proposal }) {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  const run = async () => {
    setLoading(true); setError(""); setResult(null);
    try {
      const r = await analyzeProposal({
        title: proposal?.title || "",
        department: proposal?.department || "",
        description: proposal?.description || "",
      });
      setResult(r);
    } catch (e) {
      setError(e?.message || "AI analysis failed");
    } finally { setLoading(false); }
  };

  return (
    <aside className="bg-card rounded-lg border border-border shadow-card p-5 sticky top-4">
      <div className="flex items-center gap-2 mb-2">
        <div className="p-1.5 rounded-md bg-primary-soft">
          <Sparkles className="w-4 h-4 text-primary" />
        </div>
        <h3 className="font-semibold">AI Assistant</h3>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        AI analysis is advisory only. The committee member's judgment takes precedence.
      </p>

      {!result && !loading && (
        <Button variant="primary" size="md" className="w-full" onClick={run}>
          <Sparkles className="w-4 h-4" /> Analyze with AI
        </Button>
      )}

      {loading && <SkeletonLoader />}
      {error && <p className="text-sm text-destructive">{error}</p>}

      {result && (
        <div>
          <Section title="Summary">
            <p className="text-muted-foreground leading-relaxed">{result.summary}</p>
          </Section>
          <Section title="Strengths & Weaknesses">
            <div className="grid gap-3">
              <div>
                <p className="text-xs font-semibold text-green-700 uppercase mb-1">Strengths</p>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  {(result.strengths || []).map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
              <div>
                <p className="text-xs font-semibold text-red-700 uppercase mb-1">Weaknesses</p>
                <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                  {(result.weaknesses || []).map((s, i) => <li key={i}>{s}</li>)}
                </ul>
              </div>
            </div>
          </Section>
          <Section title="Suggested Score">
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-bold text-primary">{result.suggestedScore}</span>
              <span className="text-muted-foreground">/ 55</span>
            </div>
          </Section>
          <Section title="Scoring Hints" defaultOpen={false}>
            <ul className="space-y-2 text-muted-foreground">
              {Object.entries(result.criteriaHints || {}).map(([k, v]) => (
                <li key={k}><span className="font-medium text-foreground">{k}:</span> {v}</li>
              ))}
            </ul>
          </Section>
          <Button variant="ghost" size="sm" className="w-full mt-3" onClick={run}>Re-analyze</Button>
        </div>
      )}
    </aside>
  );
}
