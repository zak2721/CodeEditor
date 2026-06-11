// @ts-nocheck
import { clsx } from "clsx";
import { formatDateTime } from "../../utils/formatDate";

export default function ChatMessage({ message, currentUser }) {
  const isMine = message.senderId === currentUser?.id;
  const isStudent = message.role === "student";
  return (
    <div className={clsx("flex", isMine ? "justify-end" : "justify-start")}>
      <div className={clsx("max-w-[70%] rounded-lg px-3 py-2 shadow-card",
        isStudent ? "bg-accent-soft text-foreground" : "bg-primary-soft text-foreground",
        isMine && "ring-1 ring-primary/20")}>
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-xs font-semibold">{message.sender}</span>
          <span className={clsx("text-[10px] px-1.5 py-0.5 rounded uppercase",
            isStudent ? "bg-accent/20 text-accent-foreground" : "bg-primary/10 text-primary")}>
            {message.role}
          </span>
        </div>
        <p className="text-sm whitespace-pre-wrap">{message.text}</p>
        <p className="text-[10px] text-muted-foreground mt-1">{formatDateTime(message.timestamp)}</p>
      </div>
    </div>
  );
}
