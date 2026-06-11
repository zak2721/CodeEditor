// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";

export const Route = createFileRoute("/_app/coordinator/committees")({
  component: ManageCommittees,
});

const SEED = [
  { id: 1, name: "Dr. Sarah Chen", email: "sarah@uni.edu", department: "Computer Science", assigned: 5 },
  { id: 2, name: "Prof. Daniel Okoye", email: "daniel@uni.edu", department: "Engineering", assigned: 3 },
];

function ManageCommittees() {
  const [list, setList] = useState(SEED);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", email: "", department: "" });
  const add = (e) => {
    e.preventDefault();
    setList(l => [...l, { id: l.length + 1, ...f, assigned: 0 }]);
    setOpen(false); setF({ name: "", email: "", department: "" });
  };
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Committee Members</h1>
        <Button variant="primary" onClick={() => setOpen(true)}>+ Add Member</Button>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr><th className="text-left p-3">Name</th><th className="text-left p-3">Email</th><th className="text-left p-3">Department</th><th className="text-left p-3">Assigned</th><th /></tr>
          </thead>
          <tbody>
            {list.map(m => (
              <tr key={m.id} className="border-t border-border">
                <td className="p-3">{m.name}</td><td className="p-3">{m.email}</td><td className="p-3">{m.department}</td><td className="p-3">{m.assigned}</td>
                <td className="p-3 text-right"><Button size="sm" variant="ghost" onClick={() => setList(l => l.filter(x => x.id !== m.id))}>Remove</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add Committee Member">
        <form onSubmit={add} className="space-y-3">
          <Input label="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
          <Input label="Email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
          <Input label="Department" value={f.department} onChange={(e) => setF({ ...f, department: e.target.value })} required />
          <Button type="submit" variant="primary">Add</Button>
        </form>
      </Modal>
    </div>
  );
}
