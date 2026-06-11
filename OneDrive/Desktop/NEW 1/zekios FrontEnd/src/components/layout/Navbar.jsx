// @ts-nocheck
import { Link } from "@tanstack/react-router";
import { Sparkles, MessageSquare } from "lucide-react";
import NotificationBell from "../ui/NotificationBell";
import { useAuth } from "../../hooks/useAuth";

export default function Navbar() {
  const { user } = useAuth();
  return (
    <header className="sticky top-0 z-30 bg-card border-b border-border h-16 px-6 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <div className="p-1.5 rounded-md bg-primary text-primary-foreground"><Sparkles className="w-4 h-4" /></div>
        <div>
          <h1 className="font-display font-bold text-base leading-tight">InnovatED Hub</h1>
          <p className="text-[10px] text-muted-foreground leading-tight">AI Powered Proposal Evaluation</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <Link to="/chat" className="p-2 rounded-lg hover:bg-muted" title="Chat">
          <MessageSquare className="w-5 h-5" />
        </Link>
        <NotificationBell />
        <div className="flex items-center gap-2 pl-3 border-l border-border">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
            {(user?.name || "U").charAt(0).toUpperCase()}
          </div>
          <div className="text-sm leading-tight">
            <p className="font-medium">{user?.name || "User"}</p>
            <p className="text-xs text-muted-foreground capitalize">{user?.role || ""}</p>
          </div>
        </div>
      </div>
    </header>
  );
}
