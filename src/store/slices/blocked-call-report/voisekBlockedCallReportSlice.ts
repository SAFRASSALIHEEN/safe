import { VoisekBlockedCallItem, VoisekBlockedCallReportModel } from '@/models/blocked_call_report_models/blockedCallReportModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekBlockedCallsReportState {
  items: VoisekBlockedCallItem[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  count: number;
  numPages: number;
  currentPage: number;
}

const initialState: VoisekBlockedCallsReportState = {
  items: [],
  loading: 'idle',
  error: null,
  count: 0,
  numPages: 0,
  currentPage: 0,
};

const voisekSignedCallsReport = createSlice({
  name: 'voisekBlocedCallsReport',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchVoisekBlockedCallsReportStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchVoisekBLockedCallsReportSuccess: (state, action: PayloadAction<VoisekBlockedCallReportModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload.results;
      state.count = action.payload.count;
      state.numPages = action.payload.num_pages;
      state.currentPage = action.payload.current_page;
    },
    fetchVoisekBlockedCallsReportFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

   

    // --- Create Blacklist Item (Modified) ---
   
  },
});

export const {
    fetchVoisekBlockedCallsReportStart,
    fetchVoisekBLockedCallsReportSuccess,
    fetchVoisekBlockedCallsReportFailure,
} = voisekSignedCallsReport.actions;

export default voisekSignedCallsReport.reducer;