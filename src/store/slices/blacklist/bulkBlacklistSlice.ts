// src/features/numberListUpload/numberListUploadSlice.ts

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ApiResponse } from '@/models/blacklist_models/bulkBlacklistModel'; // Adjust the path to your types.ts file

// Define the shape of your slice's state
interface NumberListUploadState {
  loading: boolean;
  error: string | null;
  data: ApiResponse | null; // To store total, inserted, and errors
}

// Initial state for the slice
const initialState: NumberListUploadState = {
  loading: false,
  error: null,
  data: null,
};

const numberListUploadSlice = createSlice({
  name: 'bulkBlacklist', // This is the name used in your Redux store
  initialState,
  reducers: {
    // Action to handle the start of the upload process
    uploadNumbersStart: (state) => {
      state.loading = true;
      state.error = null; // Clear previous errors
      state.data = null; // Clear previous data
    },
    // Action to handle successful upload
    uploadNumbersSuccess: (state, action: PayloadAction<ApiResponse>) => {
      state.loading = false;
      state.data = action.payload; // Store the API response (total, inserted, errors)
      state.error = null; // Ensure no error on success
    },
    // Action to handle failed upload (or partial success treated as failure)
    uploadNumbersFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload; // Store the error message
      state.data = null; // Clear data on failure
    },
    // Optional: Action to clear the upload state (e.g., after navigating away)
    resetUploadState: (state) => {
      state.loading = false;
      state.error = null;
      state.data = null;
    },
  },
});

// Export the action creators
export const {
  uploadNumbersStart,
  uploadNumbersSuccess,
  uploadNumbersFailure,
  resetUploadState,
} = numberListUploadSlice.actions;

// Export the reducer
export default numberListUploadSlice.reducer;