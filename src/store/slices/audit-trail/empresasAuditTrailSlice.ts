import { EmpresasAuditTrailModel } from '@/models/audit_trails/EmpresasAuditTrailModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmpresasAuditTrailState {
  items: EmpresasAuditTrailModel | null;
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  
}

const initialState: EmpresasAuditTrailState = {
  items: null,
  loading: 'idle',
  error: null,
  
};

const empresasAuditTrailSlice = createSlice({
  name: 'empresasAuditTrail',
  initialState,
  reducers: {
    fetchEmpresasAuditTrailStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchEmpresasAuditTrailSuccess: (state, action: PayloadAction<EmpresasAuditTrailModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload;
      
    },
    fetchEmpresasAuditTrailFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
      state.items =null
    },
    resetEmpresasAuditTrail: (state) => {
      state.items = null;
      state.loading = 'idle';
      state.error = null;
    },

   
  },
});

export const {
    fetchEmpresasAuditTrailStart,
    fetchEmpresasAuditTrailSuccess,
    fetchEmpresasAuditTrailFailure,
    resetEmpresasAuditTrail,

} = empresasAuditTrailSlice.actions;

export default empresasAuditTrailSlice.reducer;