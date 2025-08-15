import { blacklistModel, BlackNumber } from '@/models/blacklist_models/blacklistModel';
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BlacklistState {
  items: BlackNumber[];
  loading: 'idle' | 'pending' | 'succeeded' | 'failed';
  error: string | null;
  count: number;
  numPages: number;
  currentPage: number;
}

const initialState: BlacklistState = {
  items: [],
  loading: 'idle',
  error: null,
  count: 0,
  numPages: 0,
  currentPage: 0,
};

const blacklistSlice = createSlice({
  name: 'blacklist',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchBlacklistStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchBlacklistSuccess: (state, action: PayloadAction<blacklistModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload.results;
      state.count = action.payload.count;
      state.numPages = action.payload.num_pages;
      state.currentPage = action.payload.current_page;
    },
    fetchBlacklistFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Create Blacklist Item (Modified) ---
    createBlacklistItemStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    // Since the API doesn't return the created item, this success action
    // will primarily just set the loading state. The actual item will be added
    // when getBlacklist is re-fetched and fetchBlacklistSuccess is called.
    createBlacklistItemSuccess: (state) => { // Removed PayloadAction<BlackNumber>
      state.loading = 'succeeded';
      // No direct state.items.push(action.payload) here, as payload won't be a full BlackNumber
      // The re-fetch will update the items array via fetchBlacklistSuccess
    },
    createBlacklistItemFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Update Blacklist Item (Modified) ---
    updateBlacklistItemStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    // Similar to create, this will set loading state.
    // The actual update will come from the re-fetch.
    updateBlacklistItemSuccess: (state) => { // Removed PayloadAction<BlackNumber>
      state.loading = 'succeeded';
      // No direct update to state.items[index] here
      // The re-fetch will update the items array via fetchBlacklistSuccess
    },
    updateBlacklistItemFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Delete Blacklist Item (No Change - still handles optimistic removal) ---
    deleteBlacklistItemStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    // This can remain as is, as the service will pass the black_number_id.
    // It provides a quick UI update before the re-fetch confirms.
    deleteBlacklistItemSuccess: (state, action: PayloadAction<number>) => {
      state.loading = 'succeeded';
      const id = action.payload;
      state.items = state.items.filter((item) => item.black_number_id !== id);
    },
    deleteBlacklistItemFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
    resetBlacklistState: (state) => {
        state.items = [],
        state.loading= 'idle',
        state.error= null,
        state.count= 0,
        state.numPages= 0,
        state.currentPage= 0
    }
  },
});

export const {
  fetchBlacklistStart,
  fetchBlacklistSuccess,
  fetchBlacklistFailure,
  createBlacklistItemStart,
  createBlacklistItemSuccess, // Now requires no payload
  createBlacklistItemFailure,
  updateBlacklistItemStart,
  updateBlacklistItemSuccess, // Now requires no payload
  updateBlacklistItemFailure,
  deleteBlacklistItemStart,
  deleteBlacklistItemSuccess,
  deleteBlacklistItemFailure,
  clearError,
  resetBlacklistState
} = blacklistSlice.actions;

export default blacklistSlice.reducer;