// @ts-nocheck
import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "chat",
  initialState: { rooms: [], activeRoomId: null, unreadByRoom: {} },
  reducers: {
    setRooms(s, { payload }) { s.rooms = payload; },
    setActiveRoom(s, { payload }) {
      s.activeRoomId = payload;
      if (payload) s.unreadByRoom[payload] = 0;
    },
    incrementUnread(s, { payload }) {
      s.unreadByRoom[payload] = (s.unreadByRoom[payload] || 0) + 1;
    },
    clearUnread(s, { payload }) { s.unreadByRoom[payload] = 0; },
  },
});

export const { setRooms, setActiveRoom, incrementUnread, clearUnread } = slice.actions;
export default slice.reducer;
