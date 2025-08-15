import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { User, Product } from '@/models/auth_models/userModel';

import { LocalCookies } from '@/constants/localService';
import { setAuthTokenWithExpiration } from '@/lib/cookies';
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { getCookie, getCookies, setCookie, deleteCookie, hasCookie } from 'cookies-next';


interface AuthState {
  loading: boolean;
  token: string | null;
  user: User | null;
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  currentProduct: Product | null; // Add currentProduct to the state
}

const initialState: AuthState = {
  loading: false,
  token: null,
  user: null,
  status: 'idle',
  error: null,
  currentProduct: null, // Initialize currentProduct
};

const authSlice = createSlice({
  name: 'twoFactor',
  initialState,
  reducers: {
    twoFactorRequest(state) {
      state.loading = true;
      state.error = null;
    },

    twoFactorSuccess(state, action: PayloadAction<{ token: string; user: User }>) {
      state.status = 'succeeded';
      state.token = action.payload.token;
      state.user = action.payload.user;
      state.error = null;

      setAuthTokenWithExpiration(LocalCookies.authToken, action.payload.token,25);
      setAuthTokenWithExpiration(LocalCookies.authUser, JSON.stringify(action.payload.user), 25);
      

      // Add guard to avoid error if user or products is undefined
      if (
        action.payload.user &&
        Array.isArray(action.payload.user.products) &&
        action.payload.user.products.length > 0
      ) {
        const firstProduct = action.payload.user.products[0];
        setAuthTokenWithExpiration(LocalCookies.currentProduct, JSON.stringify(firstProduct), 25);
        state.currentProduct = firstProduct;
      } else {
        deleteCookie(LocalCookies.currentProduct);
        state.currentProduct = null;
      }
      state.loading = false;
    },
    twoFactorFailure(state, action: PayloadAction<string>) {
      state.status = 'failed';
      state.error = action.payload;
      state.token = null;
      state.user = null;
      state.loading = false;
      deleteCookie(LocalCookies.authToken);
      deleteCookie(LocalCookies.authUser);
      deleteCookie(LocalCookies.currentProduct);
      state.currentProduct = null;
    },
    twoFactorLogoutRequest(state) {
      state.loading = true;
      state.error = null;
    },
    twoFactorlogout(state,action: PayloadAction<AppRouterInstance>) {
      
      state.status = 'idle';
      state.token = null;
      state.user = null;
      state.error = null;
      deleteCookie(LocalCookies.authToken);
      deleteCookie(LocalCookies.authUser);
      deleteCookie(LocalCookies.currentProduct);
      localStorage.clear()
      state.currentProduct = null;
      action.payload.push("/login")
      state.loading = false;
    },
    resetStatus(state) {
      state.status = 'idle';
      state.error = null;
      state.loading = false;
    },
    setCurrentProduct(state, action: PayloadAction<Product | null>) {
      state.currentProduct = action.payload;
      if (action.payload) {
        setAuthTokenWithExpiration(LocalCookies.currentProduct, JSON.stringify(action.payload), 25);
      } else {
        deleteCookie(LocalCookies.currentProduct);
      }
    },
  },
});

export const {
  twoFactorRequest,
  twoFactorFailure,
  twoFactorSuccess,
  twoFactorLogoutRequest,
  twoFactorlogout,
  resetStatus,
  setCurrentProduct,
} = authSlice.actions;

export const selectToken = (state: { twoFactor: AuthState }) => state.twoFactor.token;
export const selectUser = (state: { twoFactor: AuthState }) => state.twoFactor.user;
export const selectAuthStatus = (state: { twoFactor: AuthState }) => state.twoFactor.status;
export const selectAuthError = (state: { twoFactor: AuthState }) => state.twoFactor.error;
export const selectCurrentProduct = (state: { twoFactor: AuthState }) => state.twoFactor.currentProduct;
export const selectUserProduct = (state: { twoFactor: AuthState }) => state.twoFactor.user?.products;

export default authSlice.reducer;


