// @ts-nocheck
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import { useDispatch, useSelector } from "react-redux";
import { clsx } from "clsx";
import {
  LayoutDashboard, FileText, Upload, Star, FolderKanban, Users, Building2,
  BarChart3, ShieldCheck, MessageSquare, LogOut, ListChecks, Coins, ClipboardCheck, Sparkles,
} from "lucide-react";
import { useAuth } from "../../hooks/useAuth";
import { logout } from "../../store/authSlice";

const NAV = {
  student: [
    { to: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/student/submit-proposal", label: "Submit Proposal", icon: Upload },
    { to: "/student/my-proposals", label: "My Proposals", icon: FileText },
    { to: "/student/submit-mvp", label: "Submit MVP", icon: Sparkles },
    { to: "/student/financial", label: "Financial", icon: Coins },
    { to: "/student/feedback", label: "Feedback", icon: ClipboardCheck },
  ],
  committee: [
    { to: "/committee/dashboard", label: "Dashboard", icon: LayoutDashboard },
  ],
  coordinator: [
    { to: "/coordinator/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/coordinator/committees", label: "Committees", icon: Users },
    { to: "/coordinator/evaluations", label: "Evaluations", icon: ListChecks },
    { to: "/coordinator/financial", label: "Financial", icon: Coins },
  ],
  director: [
    { to: "/director/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/director/analytics", label: "Analytics", icon: BarChart3 },
    { to: "/director/all-projects", label: "All Projects", icon: FolderKanban },
  ],
  admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: LayoutDashboard },
    { to: "/admin/users", label: "Users", icon: Users },
    { to: "/admin/departments", label: "Departments", icon: Building2 },
  ],
};

export default function Sidebar() {
  const { role } = useAuth();
  const items = NAV[role] || [];
  const unreadCount = useSelector(s => Object.values(s.chat.unreadByRoom).reduce((a, b) => a + b, 0));
  const location = useLocation();
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const doLogout = () => { dispatch(logout()); navigate({ to: "/login" }); };

  return (
    <aside className="w-64 bg-sidebar text-sidebar-foreground flex flex-col">
      <div className="h-16 px-5 flex items-center gap-2 border-b border-white/10">
        <div className="p-1.5 rounded-md bg-accent text-accent-foreground"><ShieldCheck className="w-4 h-4" /></div>
        <span className="font-display font-bold">InnovatED Hub</span>
      </div>
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {items.map(({ to, label, icon: Icon }) => {
          const active = location.pathname === to;
          return (
            <Link key={to} to={to}
              className={clsx("flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition",
                active ? "bg-sidebar-accent text-white" : "hover:bg-sidebar-accent/60")}>
              <Icon className="w-4 h-4" /> {label}
            </Link>
          );
        })}
        <Link to="/chat"
          className={clsx("flex items-center gap-3 px-3 py-2 rounded-lg text-sm transition",
            location.pathname === "/chat" ? "bg-sidebar-accent text-white" : "hover:bg-sidebar-accent/60")}>
          <MessageSquare className="w-4 h-4" /> Chat
          {unreadCount > 0 && (
            <span className="ml-auto bg-accent text-accent-foreground text-[10px] font-semibold rounded-full px-1.5 py-0.5">
              {unreadCount}
            </span>
          )}
        </Link>
      </nav>
      <button onClick={doLogout}
        className="m-3 flex items-center gap-3 px-3 py-2 rounded-lg text-sm hover:bg-sidebar-accent/60">
        <LogOut className="w-4 h-4" /> Logout
      </button>
    </aside>
  );
}
