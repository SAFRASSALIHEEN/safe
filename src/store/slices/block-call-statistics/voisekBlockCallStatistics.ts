import { VoisekBlockedCallStatisticsModel } from '@/models/black_call_statistics_models/voisekBlackCallStatisticsModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekBlockCallStatisticsState {
  items: VoisekBlockedCallStatisticsModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: VoisekBlockCallStatisticsState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const voisekBlockedCallStatisticsSlice = createSlice({
  name: 'voisekBlockedCallStatics',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchVoisekBlockedCallStatisticsStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchVoisekBlockedCallStatisticsSuccess: (state, action: PayloadAction<VoisekBlockedCallStatisticsModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchVoisekBlockedCallStatisticsFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },

    // --- Create Blacklist Item (Modified) ---
   
  },
});

export const {
    fetchVoisekBlockedCallStatisticsStart,
    fetchVoisekBlockedCallStatisticsSuccess,
    fetchVoisekBlockedCallStatisticsFailure,
  
} = voisekBlockedCallStatisticsSlice.actions;

export default voisekBlockedCallStatisticsSlice.reducer;