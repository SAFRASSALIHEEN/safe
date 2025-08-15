import { removeAuthToken } from '@/lib/cookies';
import { createSlice ,PayloadAction} from '@reduxjs/toolkit';

interface LogoutState {
  loading: boolean;
  error: string | null;
  data: any; // Can be improved with proper types
}

const initialState: LogoutState = {
  loading: false,
  error: null,
  data: null,
};

const logoutSlice = createSlice({
  name: 'logout',
  initialState,
  reducers: {
    logoutRequest: (state) => {
      state.loading = true;
      state.error = null;
    },
    logoutSuccess: (state, action: PayloadAction<any>) => {
      state.loading = false;
      state.data = action.payload;
      
    },
    logoutFailure: (state, action: PayloadAction<string>) => {
      state.loading = false;
      state.error = action.payload;
    },
  },
});

export const { logoutRequest, logoutSuccess, logoutFailure } = logoutSlice.actions;
export default logoutSlice.reducer;