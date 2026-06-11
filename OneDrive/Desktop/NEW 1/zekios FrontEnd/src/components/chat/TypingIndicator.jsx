// @ts-nocheck
export default function TypingIndicator({ users }) {
  if (!users?.length) return null;
  const label = users.length === 1 ? `${users[0]} is typing…` : `${users.join(", ")} are typing…`;
  return (
    <div className="flex items-center gap-2 px-3 py-1 text-xs text-muted-foreground">
      <span className="flex gap-0.5">
        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "120ms" }} />
        <span className="w-1.5 h-1.5 bg-primary rounded-full animate-bounce" style={{ animationDelay: "240ms" }} />
      </span>
      {label}
    </div>
  );
}
