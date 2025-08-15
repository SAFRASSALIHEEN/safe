import { blacklistModel, BlackNumber } from '@/models/blacklist_models/blacklistModel';
import { VoisekDashboardModel } from '@/models/dashboard_models/voisekDashboardModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekDashboardState {
  items: VoisekDashboardModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: VoisekDashboardState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const voisekDashboardSlice = createSlice({
  name: 'voisekDashboard',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchDashboardStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchDashboardSuccess: (state, action: PayloadAction<VoisekDashboardModel>) => {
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
  
} = voisekDashboardSlice.actions;

export default voisekDashboardSlice.reducer;