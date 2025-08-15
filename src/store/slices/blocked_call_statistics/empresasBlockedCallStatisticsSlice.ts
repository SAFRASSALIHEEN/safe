import { EmpresasBlockedCallStatisticsModel } from '@/models/blocked_call_statistics_models/empresasBlockedCallStatisticsModels';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmpresasBlockedCallStatisticsState {
  items: EmpresasBlockedCallStatisticsModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: EmpresasBlockedCallStatisticsState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const empresasBlockedCallStatisticsSlice = createSlice({
  name: 'empresasBlockedCallStatics',
  initialState,
  reducers: {
    fetchEmpresasBlockedCallStatisticsStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchEmpresasBlockedCallStatisticsSuccess: (state, action: PayloadAction<EmpresasBlockedCallStatisticsModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchEmpresasBlockedCallStatisticsFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },

   
  },
});

export const {
    fetchEmpresasBlockedCallStatisticsStart,
    fetchEmpresasBlockedCallStatisticsSuccess,
    fetchEmpresasBlockedCallStatisticsFailure,
  
} = empresasBlockedCallStatisticsSlice.actions;

export default empresasBlockedCallStatisticsSlice.reducer;