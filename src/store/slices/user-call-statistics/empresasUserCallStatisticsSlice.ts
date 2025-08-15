import { empresasUserCallStatisticsModel } from '@/models/user_call_statistics_models/userCallStatisticsModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface EmpresasUserCallStatisticsState {
    items: empresasUserCallStatisticsModel | null;
    loading: 'idle' | 'pending' | 'succeeded' | 'failed';
    error: string | null;

}

const initialState: EmpresasUserCallStatisticsState = {
    items: null,
    loading: 'idle',
    error: null,

};

const empresasUserCallStatisticsStateSlice = createSlice({
    name: 'empresasUserCallStatics',
    initialState,
    reducers: {
        // --- Fetch Blacklist (No change, works correctly) ---
        fetchEmpresasUserCallStatisticsStart: (state) => {
            state.loading = 'pending';
            state.error = null;
        },
        fetchEmpresasUserCallStatisticsSuccess: (state, action: PayloadAction<empresasUserCallStatisticsModel>) => {
            state.loading = 'succeeded';
            state.items = action.payload;

        },
        fetchEmpresasUserCallStatisticsFailure: (state, action: PayloadAction<string>) => {
            state.loading = 'failed';
            state.error = action.payload;
            state.items = null
        },

        // --- Create Blacklist Item (Modified) ---

    },
});

export const {
    fetchEmpresasUserCallStatisticsStart,
    fetchEmpresasUserCallStatisticsSuccess,
    fetchEmpresasUserCallStatisticsFailure,

} = empresasUserCallStatisticsStateSlice.actions;

export default empresasUserCallStatisticsStateSlice.reducer;