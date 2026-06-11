import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { Sparkles } from "lucide-react";
import Input from "../components/ui/Input";
import Button from "../components/ui/Button";
import { setCredentials } from "../store/authSlice";
import * as authApi from "../api/auth.api";

export const Route = createFileRoute("/login")({
  ssr: false,
  component: LoginPage,
});

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("student");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setLoading(true);
    try {
      const data = await authApi.login({ email, password });
      dispatch(setCredentials({ user: data.user, token: data.token }));
      navigate({ to: `/${data.user.role}/dashboard` as any });
    } catch (err: any) {
      // Backend offline fallback: demo login so the UI is explorable
      if (!err?.response) {
        const demo = { id: "demo", name: email.split("@")[0] || "Demo User", email, role };
        dispatch(setCredentials({ user: demo, token: "demo-token" }));
        navigate({ to: `/${role}/dashboard` as any });
        return;
      }
      setError(err?.response?.data?.message || err?.message || "Login failed");
    } finally { setLoading(false); }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-background p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="p-2 rounded-lg bg-primary text-primary-foreground"><Sparkles className="w-5 h-5" /></div>
            <span className="font-display font-bold text-2xl">InnovatED Hub</span>
          </div>
          <p className="text-sm text-muted-foreground">AI Powered Proposal Evaluation System</p>
        </div>
        <form onSubmit={submit} className="bg-card rounded-lg border border-border shadow-card p-6 space-y-4">
          <h1 className="text-xl font-semibold">Sign in</h1>
          <Input label="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          <Input label="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
          <div className="flex flex-col gap-1.5">
            <label className="text-sm font-medium">Demo role (offline only)</label>
            <select value={role} onChange={(e) => setRole(e.target.value)}
              className="px-3 py-2 rounded-lg border border-border bg-card text-sm">
              <option value="student">Student</option>
              <option value="committee">Committee</option>
              <option value="coordinator">Coordinator</option>
              <option value="director">Director</option>
              <option value="admin">Admin</option>
            </select>
            <p className="text-xs text-muted-foreground">Used only if backend is unreachable.</p>
          </div>
          {error && <p className="text-sm text-destructive">{error}</p>}
          <Button type="submit" variant="primary" loading={loading} className="w-full">Sign in</Button>
          <p className="text-sm text-center text-muted-foreground">
            No account? <Link to="/register" className="text-primary hover:underline">Register</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
