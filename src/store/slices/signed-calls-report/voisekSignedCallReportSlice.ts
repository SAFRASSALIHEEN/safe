import { VoisekSignedCalls, VoisekSignedCallsReportModel } from '@/models/signedcallreport/VoisekSignedCallsReportModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekSignedCallsReportState {
  items: VoisekSignedCalls[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  count: number;
  numPages: number;
  currentPage: number;
}

const initialState: VoisekSignedCallsReportState = {
  items: [],
  loading: 'idle',
  error: null,
  count: 0,
  numPages: 0,
  currentPage: 0,
};

const voisekSignedCallsReport = createSlice({
  name: 'voisekSignedCallsReport',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchVoisekSignedCallsReportStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchVoisekSignedCallsReportSuccess: (state, action: PayloadAction<VoisekSignedCallsReportModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload.results;
      state.count = action.payload.count;
      state.numPages = action.payload.num_pages;
      state.currentPage = action.payload.current_page;
    },
    fetchVoisekSignedCallsReportFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Create Blacklist Item (Modified) ---
   
  },
});

export const {
    fetchVoisekSignedCallsReportStart,
    fetchVoisekSignedCallsReportSuccess,
    fetchVoisekSignedCallsReportFailure,
} = voisekSignedCallsReport.actions;

export default voisekSignedCallsReport.reducer;