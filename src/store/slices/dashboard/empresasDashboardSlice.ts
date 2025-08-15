import { EmpresasDashboardModel } from '../../../models/dashboard_models/empresasDashboardModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmpresasDashboardState {
  items: EmpresasDashboardModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: EmpresasDashboardState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const empresasDashboardSlice = createSlice({
  name: 'empresasDashboard',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchDashboardStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchDashboardSuccess: (state, action: PayloadAction<EmpresasDashboardModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchDashboardFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },

    // --- Create Blacklist Item (Modified) ---
   
  },
});

export const {
  fetchDashboardFailure,
  fetchDashboardStart,
  fetchDashboardSuccess,

} = empresasDashboardSlice.actions;

export default empresasDashboardSlice.reducer;