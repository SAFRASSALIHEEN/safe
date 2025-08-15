import { VoisekSignedCallStatisticsModel } from '@/models/signed_call_statistics_models/voisekSignedCallStatisticsModels';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekSignedCallStatisticsState {
  items: VoisekSignedCallStatisticsModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: VoisekSignedCallStatisticsState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const voisekSignedCallStatisticsSlice = createSlice({
  name: 'voisekSignedCallStatics',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchVoisekSignedCallStatisticsStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchVoisekSignedCallStatisticsSuccess: (state, action: PayloadAction<VoisekSignedCallStatisticsModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchVoisekSignedCallStatisticsFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },

    // --- Create Blacklist Item (Modified) ---
   
  },
});

export const {
    fetchVoisekSignedCallStatisticsStart,
    fetchVoisekSignedCallStatisticsSuccess,
    fetchVoisekSignedCallStatisticsFailure,
  
} = voisekSignedCallStatisticsSlice.actions;

export default voisekSignedCallStatisticsSlice.reducer;