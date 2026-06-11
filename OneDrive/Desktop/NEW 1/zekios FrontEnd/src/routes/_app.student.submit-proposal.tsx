// @ts-nocheck
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import ProposalForm from "../components/forms/ProposalForm";
import * as proposalApi from "../api/proposal.api";

export const Route = createFileRoute("/_app/student/submit-proposal")({
  component: SubmitProposal,
});

function SubmitProposal() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const submit = async (fd) => {
    setLoading(true); setError("");
    try {
      await proposalApi.createProposal(fd);
      navigate({ to: "/student/my-proposals" });
    } catch (err) {
      if (!err?.response) { navigate({ to: "/student/my-proposals" }); return; }
      setError(err?.response?.data?.message || "Submission failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Submit a Proposal</h1>
      <p className="text-sm text-muted-foreground mb-6">Share your innovation with the evaluation committee.</p>
      <div className="bg-card rounded-lg border border-border shadow-card p-6">
        <ProposalForm onSubmit={submit} isLoading={loading} />
        {error && <p className="text-sm text-destructive mt-3">{error}</p>}
      </div>
    </div>
  );
}
