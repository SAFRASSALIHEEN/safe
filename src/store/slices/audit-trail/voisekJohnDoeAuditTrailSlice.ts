import { voisekJohnDoeAuditTrailModel } from '@/models/audit_trails/voisekJohnDoeAuditTrailModel';
import { VoisekSignedCallStatisticsModel } from '@/models/signed_call_statistics_models/voisekSignedCallStatisticsModels';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekJohnDoeAuditTrailState {
  items: voisekJohnDoeAuditTrailModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: VoisekJohnDoeAuditTrailState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const voisekJohnDoeAuditTrailSlice = createSlice({
  name: 'voisekJohnDoeAuditTrail',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchVoisekJohnDoeAuditTrailStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchVoisekJohnDoeAuditTrailSuccess: (state, action: PayloadAction<voisekJohnDoeAuditTrailModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchVoisekJohnDoeAuditTrailFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },
    resetVoisekJohnDoeAuditTrail:(state)=>{
      state.error = null,
      state.items = null,
      state.loading = 'idle'
    }

    
   
  },
});

export const {
    fetchVoisekJohnDoeAuditTrailStart,
    fetchVoisekJohnDoeAuditTrailSuccess,
    fetchVoisekJohnDoeAuditTrailFailure,
    resetVoisekJohnDoeAuditTrail
  
} = voisekJohnDoeAuditTrailSlice.actions;

export default voisekJohnDoeAuditTrailSlice.reducer;