import { EmpresasSignedCallStatisticsModel } from '@/models/signed_call_statistics_models/empresasSignedCallStatisticsModels';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmpresasSignedCallStatisticsState {
  items: EmpresasSignedCallStatisticsModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: EmpresasSignedCallStatisticsState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const empresasSignedCallStatisticsSlice = createSlice({
  name: 'empresasSignedCallStatics',
  initialState,
  reducers: {
    fetchEmpresasSignedCallStatisticsStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchEmpresasSignedCallStatisticsSuccess: (state, action: PayloadAction<EmpresasSignedCallStatisticsModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchEmpresasSignedCallStatisticsFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },

   
  },
});

export const {
    fetchEmpresasSignedCallStatisticsStart,
    fetchEmpresasSignedCallStatisticsSuccess,
    fetchEmpresasSignedCallStatisticsFailure,
  
} = empresasSignedCallStatisticsSlice.actions;

export default empresasSignedCallStatisticsSlice.reducer;