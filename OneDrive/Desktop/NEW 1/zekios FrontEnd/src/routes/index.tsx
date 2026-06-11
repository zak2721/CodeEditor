import { createFileRoute, Navigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  ssr: false,
  component: Index,
});

function Index() {
  const [target, setTarget] = useState<string | null>(null);
  useEffect(() => {
    try {
      const user = JSON.parse(localStorage.getItem("user") || "null");
      if (user?.role) setTarget(`/${user.role}/dashboard`);
      else setTarget("/login");
    } catch { setTarget("/login"); }
  }, []);
  if (!target) return null;
  return <Navigate to={target as any} />;
}
