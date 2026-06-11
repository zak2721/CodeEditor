// @ts-nocheck
import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "notification",
  initialState: {
    notifications: [
      { id: 1, text: "Welcome to InnovatED Hub", time: new Date().toISOString(), read: false },
    ],
    unreadCount: 1,
  },
  reducers: {
    setNotifications(s, { payload }) {
      s.notifications = payload;
      s.unreadCount = payload.filter(n => !n.read).length;
    },
    addNotification(s, { payload }) {
      s.notifications.unshift(payload);
      if (!payload.read) s.unreadCount += 1;
    },
    markAllRead(s) {
      s.notifications.forEach(n => (n.read = true));
      s.unreadCount = 0;
    },
  },
});

export const { setNotifications, addNotification, markAllRead } = slice.actions;
export default slice.reducer;
