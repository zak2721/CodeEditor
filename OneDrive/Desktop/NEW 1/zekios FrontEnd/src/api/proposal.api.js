// @ts-nocheck
import api from "./axios";
export const listProposals = () => api.get("/api/proposals").then(r => r.data);
export const getProposal = (id) => api.get(`/api/proposals/${id}`).then(r => r.data);
export const createProposal = (formData) =>
  api.post("/api/proposals", formData, { headers: { "Content-Type": "multipart/form-data" } }).then(r => r.data);
export const myProposals = () => api.get("/api/proposals/mine").then(r => r.data);
export const assignedProposals = () => api.get("/api/proposals/assigned").then(r => r.data);
