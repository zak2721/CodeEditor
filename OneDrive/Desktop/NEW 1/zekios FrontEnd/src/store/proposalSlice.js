// @ts-nocheck
import { createSlice } from "@reduxjs/toolkit";

const slice = createSlice({
  name: "proposal",
  initialState: { proposals: [], currentProposal: null, loading: false, error: null },
  reducers: {
    setProposals(s, { payload }) { s.proposals = payload; },
    setCurrentProposal(s, { payload }) { s.currentProposal = payload; },
    updateProposalStatus(s, { payload }) {
      const p = s.proposals.find(x => x.id === payload.id);
      if (p) p.status = payload.status;
    },
    setLoading(s, { payload }) { s.loading = payload; },
    setError(s, { payload }) { s.error = payload; },
  },
});

export const { setProposals, setCurrentProposal, updateProposalStatus, setLoading, setError } = slice.actions;
export default slice.reducer;
