import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { EmpresasCallReportModel, EmpresasCallReportItem } from '@/models/signedcallreport/empresasCallReportModel';

export interface EmpresasCallReportState {
  items: EmpresasCallReportItem[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  count: number;
  numPages: number;
  currentPage: number;
}

const initialState: EmpresasCallReportState = {
  items: [],
  loading: 'idle',
  error: null,
  count: 0,
  numPages: 0,
  currentPage: 0,
};

const empresasCallReportSlice = createSlice({
  name: 'empresasCallReport',
  initialState,
  reducers: {
    fetchCallReportStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchCallReportSuccess: (state, action: PayloadAction<EmpresasCallReportModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload.results;
      state.count = action.payload.count;
      state.numPages = action.payload.num_pages;
      state.currentPage = action.payload.current_page;
    },
    fetchCallReportFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },
    clearCallReportError: (state) => {
      state.error = null;
    }
  }
});

export const {
  fetchCallReportStart,
  fetchCallReportSuccess,
  fetchCallReportFailure,
  clearCallReportError
} = empresasCallReportSlice.actions;

export default empresasCallReportSlice.reducer;
