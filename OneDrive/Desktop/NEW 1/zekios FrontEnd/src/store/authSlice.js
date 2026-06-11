// @ts-nocheck
import { createSlice } from "@reduxjs/toolkit";

const loadInitial = () => {
  if (typeof window === "undefined") return { user: null, token: null, isLoggedIn: false };
  try {
    const token = localStorage.getItem("token");
    const user = JSON.parse(localStorage.getItem("user") || "null");
    return { user, token, isLoggedIn: !!token };
  } catch { return { user: null, token: null, isLoggedIn: false }; }
};

const slice = createSlice({
  name: "auth",
  initialState: loadInitial(),
  reducers: {
    setCredentials(state, { payload }) {
      state.user = payload.user;
      state.token = payload.token;
      state.isLoggedIn = true;
      if (typeof window !== "undefined") {
        localStorage.setItem("token", payload.token);
        localStorage.setItem("user", JSON.stringify(payload.user));
      }
    },
    logout(state) {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      if (typeof window !== "undefined") {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
      }
    },
  },
});

export const { setCredentials, logout } = slice.actions;
export default slice.reducer;
