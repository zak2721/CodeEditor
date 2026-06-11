// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import EvaluationForm from "../components/forms/EvaluationForm";
import ProposalAIPanel from "../components/ai/ProposalAIPanel";

export const Route = createFileRoute("/_app/committee/evaluate-mvp/$id")({
  component: EvaluateMVP,
});

function EvaluateMVP() {
  const { id } = Route.useParams();
  const proposal = { title: `MVP for proposal ${id}`, department: "—", description: "MVP submission to evaluate." };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-card rounded-lg border border-border shadow-card p-6">
          <h1 className="text-2xl font-bold">{proposal.title}</h1>
          <p className="text-sm text-muted-foreground mt-2">{proposal.description}</p>
        </div>
        <div className="bg-card rounded-lg border border-border shadow-card p-6">
          <h2 className="font-semibold mb-4">MVP Evaluation</h2>
          <EvaluationForm mode="mvp" onSubmit={(d) => { console.log(d); alert("MVP evaluation submitted (mock)"); }} />
        </div>
      </div>
      <div><ProposalAIPanel proposal={proposal} /></div>
    </div>
  );
}
