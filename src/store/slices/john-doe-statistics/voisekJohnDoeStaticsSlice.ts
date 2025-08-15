import { voisekJohnDoeStatisticsModel } from '@/models/john_does_statistics_models/voisekJohnDoeStatisticsModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface VoisekJohnDoeStatisticsState {
    items: voisekJohnDoeStatisticsModel | null;
    loading: 'idle' | 'pending' | 'succeeded' | 'failed';
    error: string | null;

}

const initialState: VoisekJohnDoeStatisticsState = {
    items: null,
    loading: 'idle',
    error: null,

};

const voisekJohnDoeStatisticsStateSlice = createSlice({
    name: 'voisekJohnDoeStatics',
    initialState,
    reducers: {
        // --- Fetch Blacklist (No change, works correctly) ---
        fetchVoisekJohnDoeStatisticsStart: (state) => {
            state.loading = 'pending';
            state.error = null;
        },
        fetchVoisekJohnDoeStatisticsSuccess: (state, action: PayloadAction<voisekJohnDoeStatisticsModel>) => {
            state.loading = 'succeeded';
            state.items = action.payload;

        },
        fetchVoisekJohnDoeStatisticsFailure: (state, action: PayloadAction<string>) => {
            state.loading = 'failed';
            state.error = action.payload;
            state.items = null
        },

        // --- Create Blacklist Item (Modified) ---

    },
});

export const {
    fetchVoisekJohnDoeStatisticsStart,
    fetchVoisekJohnDoeStatisticsSuccess,
    fetchVoisekJohnDoeStatisticsFailure,

} = voisekJohnDoeStatisticsStateSlice.actions;

export default voisekJohnDoeStatisticsStateSlice.reducer;