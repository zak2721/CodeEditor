// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";

export const Route = createFileRoute("/_app/admin/departments")({
  component: ManageDepartments,
});

const SEED = ["Computer Science", "Engineering", "Business", "Design", "Medicine", "Science"];
const DEFAULT_CRITERIA = ["Innovation & Originality","Technical Feasibility","Market Potential","Social Impact","Team Capability","Clarity of Problem","Quality of Solution","Resource Planning","Sustainability","Scalability","Alignment with University Mission"];

function ManageDepartments() {
  const [list, setList] = useState(SEED);
  const [neu, setNeu] = useState("");
  const [criteria, setCriteria] = useState(DEFAULT_CRITERIA);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="bg-card rounded-lg border border-border shadow-card p-5">
        <h2 className="font-semibold mb-3">Departments</h2>
        <ul className="space-y-1.5">
          {list.map((d, i) => (
            <li key={i} className="flex items-center justify-between text-sm bg-muted/40 rounded p-2">
              <span>{d}</span>
              <button onClick={() => setList(list.filter((_, j) => j !== i))}
                className="text-xs text-destructive hover:underline">Delete</button>
            </li>
          ))}
        </ul>
        <div className="flex gap-2 mt-4">
          <Input value={neu} onChange={(e) => setNeu(e.target.value)} placeholder="New department" />
          <Button variant="primary" onClick={() => { if (neu) { setList([...list, neu]); setNeu(""); } }}>Add</Button>
        </div>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-card p-5">
        <h2 className="font-semibold mb-3">Evaluation Criteria (11)</h2>
        <div className="space-y-2">
          {criteria.map((c, i) => (
            <Input key={i} value={c} onChange={(e) => setCriteria(criteria.map((x, j) => j === i ? e.target.value : x))} />
          ))}
        </div>
        <Button variant="primary" className="mt-4">Save</Button>
      </div>
    </div>
  );
}
