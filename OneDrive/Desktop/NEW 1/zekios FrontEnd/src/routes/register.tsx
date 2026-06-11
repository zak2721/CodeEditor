import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import * as authApi from "../api/auth.api";

export const Route = createFileRoute("/register")({
  ssr: false,
  component: RegisterPage,
});

const DEPARTMENTS = ["Computer Science", "Engineering", "Business", "Design", "Medicine", "Science"];

function RegisterPage() {
  const [f, setF] = useState({ name: "", email: "", studentId: "", department: "", password: "", confirm: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const set = (k: string) => (e: any) => setF(p => ({ ...p, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (f.password !== f.confirm) return setError("Passwords do not match");
    setLoading(true);
    try {
      await authApi.register({ ...f, role: "student" });
      navigate({ to: "/login" });
    } catch (err: any) {
      if (!err?.response) { navigate({ to: "/login" }); return; }
      setError(err?.response?.data?.message || "Registration failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <form onSubmit={submit} className="w-full max-w-md bg-card rounded-lg border border-border shadow-card p-6 space-y-4">
        <h1 className="text-xl font-semibold">Create account</h1>
        <Input label="Full name" value={f.name} onChange={set("name")} required />
        <Input label="Email" type="email" value={f.email} onChange={set("email")} required />
        <Input label="Student ID" value={f.studentId} onChange={set("studentId")} required />
        <div className="flex flex-col gap-1.5">
          <label className="text-sm font-medium">Department <span className="text-destructive">*</span></label>
          <select value={f.department} onChange={set("department")} required
            className="px-3 py-2 rounded-lg border border-border bg-card text-sm">
            <option value="">Select…</option>
            {DEPARTMENTS.map(d => <option key={d}>{d}</option>)}
          </select>
        </div>
        <Input label="Password" type="password" value={f.password} onChange={set("password")} required />
        <Input label="Confirm password" type="password" value={f.confirm} onChange={set("confirm")} required />
        {error && <p className="text-sm text-destructive">{error}</p>}
        <Button type="submit" variant="primary" loading={loading} className="w-full">Register</Button>
        <p className="text-sm text-center text-muted-foreground">
          Already have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link>
        </p>
      </form>
    </div>
  );
}
