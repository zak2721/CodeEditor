// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import FileUploader from "../components/ui/FileUploader";

export const Route = createFileRoute("/_app/student/financial")({
  component: SubmitFinancial,
});

function SubmitFinancial() {
  const [budget, setBudget] = useState("");
  const [resources, setResources] = useState("");
  const [cost, setCost] = useState("");
  const [pdf, setPdf] = useState(null);
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!pdf) return alert("Financial PDF is required");
    setDone(true);
  };

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-bold mb-1">Submit Financial Plan</h1>
      <p className="text-sm text-muted-foreground mb-6">Available after MVP is passed to Incubation.</p>
      <form onSubmit={submit} className="bg-card rounded-lg border border-border shadow-card p-6 space-y-4">
        <Input label="Budget breakdown" type="textarea" value={budget} onChange={(e) => setBudget(e.target.value)} required />
        <Input label="Resource requirements" type="textarea" value={resources} onChange={(e) => setResources(e.target.value)} required />
        <Input label="Cost estimate (ETB)" type="number" value={cost} onChange={(e) => setCost(e.target.value)} required />
        <div>
          <label className="text-sm font-medium block mb-1.5">Financial PDF *</label>
          <FileUploader accept=".pdf" maxSizeMB={10} onChange={setPdf} />
        </div>
        <Button type="submit" variant="primary">Submit</Button>
        {done && <p className="text-sm text-green-700">Financial plan submitted (mock).</p>}
      </form>
    </div>
  );
}
