// @ts-nocheck
import api from "./axios";
export const submitEvaluation = (proposalId, payload) =>
  api.post(`/api/proposals/${proposalId}/evaluation`, payload).then(r => r.data);
export const listEvaluations = (params) =>
  api.get("/api/evaluations", { params }).then(r => r.data);
export const getEvaluation = (id) => api.get(`/api/evaluations/${id}`).then(r => r.data);
