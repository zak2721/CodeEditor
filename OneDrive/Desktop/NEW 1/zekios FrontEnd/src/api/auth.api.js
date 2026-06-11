// @ts-nocheck
import api from "./axios";
export const login = (payload) => api.post("/api/auth/login", payload).then(r => r.data);
export const register = (payload) => api.post("/api/auth/register", payload).then(r => r.data);
export const me = () => api.get("/api/auth/me").then(r => r.data);
