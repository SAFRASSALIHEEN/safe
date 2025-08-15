import { blacklistModel, BlackNumber } from '@/models/blacklist_models/blacklistModel';
import { VoisekWhitelistModel, VoisekWhiteNumber } from '@/models/whitelist_models/voisekWhitelistModel';

import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface BlacklistState {
  items: VoisekWhiteNumber[];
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

const whitelistSlice = createSlice({
  name: 'whitelist',
  initialState,
  reducers: {
    // --- Fetch Blacklist (No change, works correctly) ---
    fetchWhitelistStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    fetchWhitelistSuccess: (state, action: PayloadAction<VoisekWhitelistModel>) => {
      state.loading = 'succeeded';
      state.items = action.payload.results;
      state.count = action.payload.count;
      state.numPages = action.payload.num_pages;
      state.currentPage = action.payload.current_page;
    },
    fetchWhitelistFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Create Blacklist Item (Modified) ---
    createWhitelistItemStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    // Since the API doesn't return the created item, this success action
    // will primarily just set the loading state. The actual item will be added
    // when getBlacklist is re-fetched and fetchBlacklistSuccess is called.
    createWhitelistItemSuccess: (state) => { // Removed PayloadAction<BlackNumber>
      state.loading = 'succeeded';
      // No direct state.items.push(action.payload) here, as payload won't be a full BlackNumber
      // The re-fetch will update the items array via fetchBlacklistSuccess
    },
    createWhitelistItemFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Update Blacklist Item (Modified) ---
    updateWhitelistItemStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    // Similar to create, this will set loading state.
    // The actual update will come from the re-fetch.
    updateWhitelistItemSuccess: (state) => { // Removed PayloadAction<BlackNumber>
      state.loading = 'succeeded';
      // No direct update to state.items[index] here
      // The re-fetch will update the items array via fetchBlacklistSuccess
    },
    updateWhitelistItemFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },

    // --- Delete Blacklist Item (No Change - still handles optimistic removal) ---
    deleteWhitelistItemStart: (state) => {
      state.loading = 'pending';
      state.error = null;
    },
    // This can remain as is, as the service will pass the black_number_id.
    // It provides a quick UI update before the re-fetch confirms.
    deleteWhitelistItemSuccess: (state, action: PayloadAction<number>) => {
      state.loading = 'succeeded';
      const id = action.payload;
      state.items = state.items.filter((item) => item.white_number_id !== id);
    },
    deleteWhitelistItemFailure: (state, action: PayloadAction<string>) => {
      state.loading = 'failed';
      state.error = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    }
  },
});

export const {
  fetchWhitelistStart,
  fetchWhitelistSuccess,
  fetchWhitelistFailure,
  createWhitelistItemStart,
  createWhitelistItemSuccess, // Now requires no payload
  createWhitelistItemFailure,
  updateWhitelistItemStart,
  updateWhitelistItemSuccess, // Now requires no payload
  updateWhitelistItemFailure,
  deleteWhitelistItemStart,
  deleteWhitelistItemSuccess,
  deleteWhitelistItemFailure,
  clearError
} = whitelistSlice.actions;

export default whitelistSlice.reducer;