// @ts-nocheck
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import ChatRoomList from "../components/chat/ChatRoomList";
import ChatThread from "../components/chat/ChatThread";
import { setRooms, setActiveRoom } from "../store/chatSlice";

export const Route = createFileRoute("/_app/chat")({
  component: ChatPage,
});

function ChatPage() {
  const dispatch = useDispatch();
  const { rooms, activeRoomId } = useSelector(s => s.chat);

  useEffect(() => {
    if (rooms.length === 0) {
      dispatch(setRooms([
        { id: "p-1", title: "AI-Powered Study Companion", department: "Computer Science", description: "An AI tutor that adapts to each student's learning style.", lastMessage: "Welcome to your chat" },
        { id: "p-2", title: "Sustainable Campus Energy", department: "Engineering", description: "Solar + battery microgrid for student dorms.", lastMessage: "When can we meet?" },
      ]));
    }
  }, [dispatch, rooms.length]);

  const active = rooms.find(r => r.id === activeRoomId) || null;

  return (
    <div className="bg-card rounded-lg border border-border shadow-card overflow-hidden flex h-[calc(100vh-9rem)]">
      <div className="w-72 border-r border-border flex flex-col">
        <div className="p-3 border-b border-border">
          <h2 className="font-semibold">Conversations</h2>
        </div>
        <div className="flex-1 overflow-y-auto">
          <ChatRoomList rooms={rooms} activeId={activeRoomId} onSelect={(id) => dispatch(setActiveRoom(id))} />
        </div>
      </div>
      <ChatThread room={active} />
    </div>
  );
}
