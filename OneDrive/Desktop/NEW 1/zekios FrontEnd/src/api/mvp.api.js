// @ts-nocheck
import api from "./axios";
export const submitMVP = (formData) =>
  api.post("/api/mvps", formData, { headers: { "Content-Type": "multipart/form-data" } }).then(r => r.data);
export const evaluateMVP = (id, payload) =>
  api.post(`/api/mvps/${id}/evaluation`, payload).then(r => r.data);
export const listMVPs = () => api.get("/api/mvps").then(r => r.data);
