// @ts-nocheck
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, X } from "lucide-react";
import ChatMessage from "./ChatMessage";
import TypingIndicator from "./TypingIndicator";
import AIChatBubble from "../ai/AIChatBubble";
import Button from "../ui/Button";
import { useSocket } from "../../hooks/useSocket";
import { useAuth } from "../../hooks/useAuth";
import { askAssistant } from "../../ai/chatAssistant";

export default function ChatThread({ room }) {
  const { user } = useAuth();
  const { messages, sendMessage, typingUsers, emitTyping } = useSocket(room?.id);
  const [text, setText] = useState("");
  const [aiOpen, setAiOpen] = useState(false);
  const [aiHistory, setAiHistory] = useState([]);
  const [aiInput, setAiInput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const endRef = useRef(null);
  const typingTimer = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, typingUsers]);

  const onSend = (e) => {
    e?.preventDefault();
    if (!text.trim()) return;
    sendMessage({
      sender: user?.name || "You",
      senderId: user?.id,
      role: user?.role || "student",
      text: text.trim(),
    });
    setText("");
    emitTyping(user?.name || "You", false);
  };

  const onType = (v) => {
    setText(v);
    emitTyping(user?.name || "You", true);
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => emitTyping(user?.name || "You", false), 1200);
  };

  const askAI = async (e) => {
    e?.preventDefault();
    if (!aiInput.trim()) return;
    const userMsg = { role: "user", content: aiInput.trim() };
    const next = [...aiHistory, userMsg];
    setAiHistory(next);
    setAiInput("");
    setAiLoading(true);
    try {
      const reply = await askAssistant(
        { title: room?.title, description: room?.description, department: room?.department },
        aiHistory,
        userMsg.content,
      );
      setAiHistory([...next, { role: "ai", content: reply }]);
    } catch (err) {
      setAiHistory([...next, { role: "ai", content: `Error: ${err.message}` }]);
    } finally { setAiLoading(false); }
  };

  if (!room) return (
    <div className="flex-1 flex items-center justify-center text-muted-foreground">
      Select a conversation to begin
    </div>
  );

  return (
    <div className="flex-1 flex flex-col h-full min-h-0">
      <div className="px-4 py-3 border-b border-border bg-card flex items-center justify-between">
        <div>
          <h3 className="font-semibold">{room.title}</h3>
          <p className="text-xs text-muted-foreground">{room.department}</p>
        </div>
        <Button variant={aiOpen ? "primary" : "outline"} size="sm" onClick={() => setAiOpen(o => !o)}>
          <Sparkles className="w-4 h-4" /> Ask AI
        </Button>
      </div>

      <div className="flex-1 flex min-h-0">
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.length === 0 && (
              <p className="text-sm text-muted-foreground text-center pt-8">
                Start the conversation about this proposal.
              </p>
            )}
            {messages.map((m, i) => <ChatMessage key={i} message={m} currentUser={user} />)}
            <TypingIndicator users={typingUsers.filter(u => u !== (user?.name || "You"))} />
            <div ref={endRef} />
          </div>
          <form onSubmit={onSend} className="border-t border-border p-3 bg-card flex gap-2">
            <input value={text} onChange={(e) => onType(e.target.value)}
              placeholder="Type a message…"
              className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
            <Button type="submit" variant="primary"><Send className="w-4 h-4" /></Button>
          </form>
        </div>

        {aiOpen && (
          <div className="w-80 border-l border-border bg-background flex flex-col min-h-0">
            <div className="px-3 py-2 border-b border-border flex items-center justify-between">
              <div className="flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">InnovatED AI</span>
              </div>
              <button onClick={() => setAiOpen(false)} className="p-1 rounded hover:bg-muted"><X className="w-4 h-4" /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-3">
              {aiHistory.length === 0 && (
                <p className="text-xs text-muted-foreground">Ask anything about this proposal — strengths, market, technical feasibility, etc.</p>
              )}
              {aiHistory.map((m, i) => m.role === "ai" ? (
                <AIChatBubble key={i} message={m.content} />
              ) : (
                <div key={i} className="bg-muted rounded-lg p-2 text-sm my-2">{m.content}</div>
              ))}
              {aiLoading && <p className="text-xs text-muted-foreground animate-pulse">InnovatED AI is thinking…</p>}
            </div>
            <form onSubmit={askAI} className="border-t border-border p-2 flex gap-2">
              <input value={aiInput} onChange={(e) => setAiInput(e.target.value)}
                placeholder="Ask AI…"
                className="flex-1 px-2 py-1.5 rounded border border-border bg-card text-sm focus:outline-none focus:ring-1 focus:ring-ring" />
              <Button type="submit" variant="primary" size="sm" loading={aiLoading}>Ask</Button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
