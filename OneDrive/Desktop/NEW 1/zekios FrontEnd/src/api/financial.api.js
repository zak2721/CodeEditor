// @ts-nocheck
import api from "./axios";
export const submitFinancial = (formData) =>
  api.post("/api/financial", formData, { headers: { "Content-Type": "multipart/form-data" } }).then(r => r.data);
export const listFinancial = () => api.get("/api/financial").then(r => r.data);
export const reviewFinancial = (id, payload) =>
  api.post(`/api/financial/${id}/review`, payload).then(r => r.data);
