// @ts-nocheck
import { io } from "socket.io-client";

let _socket = null;

export const getSocket = () => {
  if (typeof window === "undefined") return null;
  if (_socket) return _socket;
  const url = import.meta.env.VITE_SOCKET_URL || "http://localhost:5000";
  _socket = io(url, {
    autoConnect: false,
    transports: ["websocket"],
    auth: () => ({ token: localStorage.getItem("token") }),
  });
  return _socket;
};

export const connectSocket = () => {
  const s = getSocket();
  if (s && !s.connected) s.connect();
  return s;
};

export const disconnectSocket = () => {
  if (_socket && _socket.connected) _socket.disconnect();
};
