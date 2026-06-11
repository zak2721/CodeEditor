// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import EvaluationForm from "../components/forms/EvaluationForm";
import ProposalAIPanel from "../components/ai/ProposalAIPanel";

export const Route = createFileRoute("/_app/committee/evaluate/$id")({
  component: EvaluateProposal,
});

const MOCK = {
  "p-1": { title: "AI-Powered Study Companion", department: "Computer Science", description: "An AI tutor that adapts to each student's learning style by detecting weak topics and generating personalized practice plans. Uses spaced repetition and natural-language explanations." },
  "p-2": { title: "Sustainable Campus Energy", department: "Engineering", description: "A solar + battery microgrid for student dorms, reducing reliance on grid power by 60% while training engineering students on real renewable systems." },
  "p-3": { title: "Smart Greenhouse", department: "Science", description: "IoT sensors for crop monitoring with automatic irrigation and a dashboard to optimize yield." },
};

function EvaluateProposal() {
  const { id } = Route.useParams();
  const proposal = MOCK[id] || { title: "Proposal", department: "—", description: "—" };
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-card rounded-lg border border-border shadow-card p-6">
          <h1 className="text-2xl font-bold mb-1">{proposal.title}</h1>
          <p className="text-sm text-muted-foreground mb-4">{proposal.department}</p>
          <p className="text-sm whitespace-pre-wrap">{proposal.description}</p>
          <a href="#" className="inline-block mt-3 text-sm text-primary hover:underline">View PDF →</a>
        </div>
        <div className="bg-card rounded-lg border border-border shadow-card p-6">
          <h2 className="font-semibold mb-4">Evaluation</h2>
          <EvaluationForm mode="proposal" onSubmit={(d) => { console.log(d); alert("Evaluation submitted (mock)"); }} />
        </div>
      </div>
      <div className="lg:col-span-1">
        <ProposalAIPanel proposal={proposal} />
      </div>
    </div>
  );
}
