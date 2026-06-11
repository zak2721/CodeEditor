// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import Input from "../components/ui/Input";
import { formatDate } from "../utils/formatDate";

export const Route = createFileRoute("/_app/admin/users")({
  component: ManageUsers,
});

const ROLES = ["student", "committee", "coordinator", "director", "admin"];
const SEED = [
  { id: 1, name: "Alex Johnson", email: "alex@uni.edu", role: "student", department: "CS", created: "2025-01-12" },
  { id: 2, name: "Dr. Chen", email: "chen@uni.edu", role: "committee", department: "CS", created: "2025-02-01" },
];

function ManageUsers() {
  const [list, setList] = useState(SEED);
  const [open, setOpen] = useState(false);
  const [f, setF] = useState({ name: "", email: "", password: "", role: "student", department: "" });
  const add = (e) => {
    e.preventDefault();
    setList(l => [...l, { id: l.length + 1, ...f, created: new Date().toISOString() }]);
    setOpen(false);
  };
  const remove = (id) => { if (confirm("Delete this user?")) setList(l => l.filter(u => u.id !== id)); };

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Users</h1>
        <Button variant="primary" onClick={() => setOpen(true)}>+ Add User</Button>
      </div>
      <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-muted text-xs uppercase text-muted-foreground">
            <tr>{["Name", "Email", "Role", "Dept", "Created", ""].map(h => <th key={h} className="text-left p-3">{h}</th>)}</tr>
          </thead>
          <tbody>
            {list.map(u => (
              <tr key={u.id} className="border-t border-border">
                <td className="p-3">{u.name}</td>
                <td className="p-3">{u.email}</td>
                <td className="p-3">
                  <select value={u.role} onChange={(e) => setList(l => l.map(x => x.id === u.id ? { ...x, role: e.target.value } : x))}
                    className="px-2 py-1 border border-border rounded text-xs">
                    {ROLES.map(r => <option key={r}>{r}</option>)}
                  </select>
                </td>
                <td className="p-3">{u.department}</td>
                <td className="p-3">{formatDate(u.created)}</td>
                <td className="p-3 text-right"><Button size="sm" variant="ghost" onClick={() => remove(u.id)}>Delete</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={open} onClose={() => setOpen(false)} title="Add User">
        <form onSubmit={add} className="space-y-3">
          <Input label="Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} required />
          <Input label="Email" type="email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} required />
          <Input label="Password" type="password" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} required />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Role</label>
            <select value={f.role} onChange={(e) => setF({ ...f, role: e.target.value })}
              className="px-3 py-2 rounded-lg border border-border bg-card text-sm">
              {ROLES.map(r => <option key={r}>{r}</option>)}
            </select>
          </div>
          <Input label="Department" value={f.department} onChange={(e) => setF({ ...f, department: e.target.value })} />
          <Button type="submit" variant="primary">Create</Button>
        </form>
      </Modal>
    </div>
  );
}
