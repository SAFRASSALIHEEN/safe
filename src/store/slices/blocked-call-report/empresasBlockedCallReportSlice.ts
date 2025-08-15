import { EmpresasBlockedCallItem, EmpresasBlockedCallReportModel } from '@/models/blocked_call_report_models/empresasBlockedCallReportModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmpresasBlockedCallsReportState {
  items: EmpresasBlockedCallItem[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  count: number;
  numPages: number;
  currentPage: number;
}

const initialState: EmpresasBlockedCallsReportState = {
  items: [],
  loading: 'idle',
  error: null,
  count: 0,
  numPages: 0,
  currentPage: 0,
};

const empresasBlockedCallsReport = createSlice({
  name: 'empresasBlockedCallsReport',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchEmpresasBlockedCallsReportStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchEmpresasBlockedCallsReportSuccess: (state, action: PayloadAction<EmpresasBlockedCallReportModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload.results;
      state.count = action.payload.count;
      state.numPages = action.payload.num_pages;
      state.currentPage = action.payload.current_page;
    },
    fetchEmpresasBlockedCallsReportFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

   

    // --- Create Blacklist Item (Modified) ---
   
  },
});

export const {
    fetchEmpresasBlockedCallsReportStart,
    fetchEmpresasBlockedCallsReportSuccess,
    fetchEmpresasBlockedCallsReportFailure,
} = empresasBlockedCallsReport.actions;

export default empresasBlockedCallsReport.reducer;