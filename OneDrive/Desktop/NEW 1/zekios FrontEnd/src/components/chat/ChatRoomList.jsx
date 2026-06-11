// @ts-nocheck
import { clsx } from "clsx";
import { useSelector } from "react-redux";

export default function ChatRoomList({ rooms, activeId, onSelect }) {
  const unread = useSelector(s => s.chat.unreadByRoom);
  return (
    <div className="divide-y divide-border">
      {rooms.length === 0 && (
        <p className="text-sm text-muted-foreground p-4">No active chats</p>
      )}
      {rooms.map(r => (
        <button key={r.id} onClick={() => onSelect(r.id)}
          className={clsx("w-full text-left p-3 hover:bg-muted transition",
            activeId === r.id && "bg-primary-soft")}>
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <p className="font-medium text-sm truncate">{r.title}</p>
              <p className="text-xs text-muted-foreground truncate mt-0.5">{r.lastMessage || "No messages yet"}</p>
            </div>
            {unread[r.id] > 0 && (
              <span className="bg-accent text-accent-foreground text-[10px] font-semibold rounded-full px-1.5 py-0.5">
                {unread[r.id]}
              </span>
            )}
          </div>
        </button>
      ))}
    </div>
  );
}
