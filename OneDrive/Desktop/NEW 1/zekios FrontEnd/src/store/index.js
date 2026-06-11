// @ts-nocheck
import { configureStore } from "@reduxjs/toolkit";
import auth from "./authSlice";
import proposal from "./proposalSlice";
import notification from "./notificationSlice";
import chat from "./chatSlice";

export const store = configureStore({
  reducer: { auth, proposal, notification, chat },
});
