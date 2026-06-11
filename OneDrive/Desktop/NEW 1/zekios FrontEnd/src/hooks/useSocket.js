// @ts-nocheck
import { useEffect, useRef, useState, useCallback } from "react";
import { connectSocket } from "../socket/socket";

export function useSocket(proposalId) {
  const socketRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [typingUsers, setTypingUsers] = useState([]);

  useEffect(() => {
    if (!proposalId) return;
    const s = connectSocket();
    if (!s) return;
    socketRef.current = s;

    const onConnect = () => s.emit("joinRoom", proposalId);
    const onMsg = (msg) => setMessages(prev => [...prev, msg]);
    const onTyping = ({ user }) => setTypingUsers(prev => prev.includes(user) ? prev : [...prev, user]);
    const onStopTyping = ({ user }) => setTypingUsers(prev => prev.filter(u => u !== user));

    if (s.connected) onConnect();
    s.on("connect", onConnect);
    s.on("receiveMessage", onMsg);
    s.on("typing", onTyping);
    s.on("stopTyping", onStopTyping);

    return () => {
      s.emit("leaveRoom", proposalId);
      s.off("connect", onConnect);
      s.off("receiveMessage", onMsg);
      s.off("typing", onTyping);
      s.off("stopTyping", onStopTyping);
    };
  }, [proposalId]);

  const sendMessage = useCallback((message) => {
    const s = socketRef.current;
    if (s && proposalId) s.emit("sendMessage", { roomId: proposalId, message });
    // optimistic
    setMessages(prev => [...prev, { ...message, pending: true, timestamp: new Date().toISOString() }]);
  }, [proposalId]);

  const emitTyping = useCallback((user, isTyping) => {
    const s = socketRef.current;
    if (s && proposalId) s.emit(isTyping ? "typing" : "stopTyping", { roomId: proposalId, user });
  }, [proposalId]);

  return { messages, sendMessage, typingUsers, emitTyping };
}
