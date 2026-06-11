import { createFileRoute, Outlet, useNavigate, useLocation } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";

export const Route = createFileRoute("/_app")({
  ssr: false,
  component: AppLayout,
});

function AppLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    if (!token || !user) {
      navigate({ to: "/login" });
      return;
    }
    // Role-based guard: path /{role}/* must match user.role
    const segs = location.pathname.split("/").filter(Boolean);
    const ROLE_PREFIXES = ["student", "committee", "coordinator", "director", "admin"];
    if (segs[0] && ROLE_PREFIXES.includes(segs[0]) && segs[0] !== user.role) {
      navigate({ to: "/unauthorized" });
      return;
    }
    setReady(true);
  }, [location.pathname, navigate]);

  if (!ready) return null;

  return (
    <div className="min-h-screen flex bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col min-w-0">
        <Navbar />
        <main className="flex-1 p-6 overflow-x-hidden">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
