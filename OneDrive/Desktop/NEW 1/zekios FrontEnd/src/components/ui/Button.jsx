// @ts-nocheck
import { clsx } from "clsx";

export default function Button({ variant = "primary", size = "md", loading, children, className, disabled, ...rest }) {
  const base = "inline-flex items-center justify-center gap-2 font-medium rounded-lg transition focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const sizes = { sm: "px-3 py-1.5 text-sm", md: "px-4 py-2 text-sm", lg: "px-5 py-3 text-base" };
  const variants = {
    primary: "bg-primary text-primary-foreground hover:opacity-90",
    secondary: "bg-secondary text-secondary-foreground hover:bg-muted",
    accent: "bg-accent text-accent-foreground hover:opacity-90",
    danger: "bg-destructive text-destructive-foreground hover:opacity-90",
    ghost: "bg-transparent hover:bg-muted text-foreground",
    outline: "border border-border bg-card hover:bg-muted text-foreground",
  };
  return (
    <button {...rest} disabled={disabled || loading} className={clsx(base, sizes[size], variants[variant], className)}>
      {loading && <span className="h-4 w-4 border-2 border-current border-r-transparent rounded-full animate-spin" />}
      {children}
    </button>
  );
}
