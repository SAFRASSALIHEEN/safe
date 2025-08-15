// src/lib/axiosInstance.ts

import { LocalCookies } from "@/constants/localService";
import axios from "axios";
import { getCookie, deleteCookie } from 'cookies-next';

// Imports for Redux and Next.js Router (these will be injected from a client component like `Providers.tsx`)
import { twoFactorlogout } from '@/store/slices/auth/twoFactor.Slice'; // Adjust path to your authSlice
import { AppDispatch } from '@/store'; // Adjust path to your store's AppDispatch type
import { AppRouterInstance } from 'next/dist/shared/lib/app-router-context.shared-runtime';
import { useRouter } from 'next/navigation'; // Type for useRouter instance



// Global variables to hold router and dispatch instances
// We initialize them as null and they'll be set by a client component (e.g., `Providers.tsx`)
let routerInstance: AppRouterInstance | null = null;
let dispatchInstance: AppDispatch | null = null;

/**
 * Setter function to inject the Next.js router instance into the Axios interceptor.
 * Called from a client component (e.g., Providers.tsx).
 */
export const setRouterInstance = (router: AppRouterInstance) => {
  routerInstance = router;
};

/**
 * Setter function to inject the Redux dispatch instance into the Axios interceptor.
 * Called from a client component (e.g., Providers.tsx).
 */
export const setDispatchInstance = (dispatch: AppDispatch) => {
  dispatchInstance = dispatch;
};

// Create the Axios instance
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_BASE_URL || "https://dev.api.voisek.net", // Your API base URL from environment variables
});

// Request Interceptor: Automatically adds the Authorization token to outgoing requests
axiosInstance.interceptors.request.use(
  (config) => {
    config.headers = config.headers || {}; // Ensure headers object exists

    // 1. Add Authorization Token from cookie if available
    const token = getCookie(LocalCookies.authToken);
    if (token) {
      // !!! IMPORTANT: Confirm with your backend if it expects 'Token' or 'Bearer' prefix !!!
      // Change `Token ${token}` to `Bearer ${token}` if your backend uses Bearer tokens.
      config.headers['Authorization'] = `Token ${token}`;
    }

    // 2. Conditionally set Content-Type header to 'application/json' if not FormData and not already set
    if (!(config.data instanceof FormData) && !config.headers['Content-Type']) {
      config.headers['Content-Type'] = 'application/json';
    }

    return config;
  },
  (error) => {
    console.error("Axios request interceptor error:", error);
    return Promise.reject(error); // Propagate any request error
  }
);

// Response Interceptor: Handles 401 Unauthorized errors (e.g., token expiration) globally
axiosInstance.interceptors.response.use(
  response => response, // If response is successful, just return it
  async error => {
    const status = error.response ? error.response.status : null;
   
    // const originalRequest = error.config; // Can be used for retry logic if needed

    // Check if the error is 401 Unauthorized
    if (status === 401) {
      console.error('Axios Interceptor: Received 401 Unauthorized. Token likely expired or invalid. Initiating global logout process.');

      // 1. Clear all relevant client-side stored authentication data (cookies, localStorage)
      deleteCookie(LocalCookies.authToken, { path: '/' }); // Delete the main auth token cookie
      deleteCookie(LocalCookies.authUser, { path: '/' }); // Delete user data cookie (if present)
      deleteCookie(LocalCookies.currentProduct, { path: '/' }); // Delete current product cookie (if present)
      localStorage.clear(); // Clear all items from local storage for a clean slate

      // 2. Dispatch Redux logout action for state consistency
      if (dispatchInstance) {
        console.log('Axios Interceptor: Dispatching Redux logout action.');
        dispatchInstance(twoFactorlogout(routerInstance!)); // Dispatch your global logout action
      } else {
        console.warn('Axios Interceptor: Redux dispatch instance not set. Redux state might be out of sync after 401.');
      }

      // 3. Perform client-side navigation to the login page
      if (routerInstance) {
        console.log('Axios Interceptor: Using Next.js router.replace to /login.');
        routerInstance.replace('/login'); // Use replace to prevent going back to the protected page
      } else if (typeof window !== 'undefined') {
        // Fallback: If routerInstance somehow isn't set (less ideal for Next.js, but works client-side)
        console.warn('Axios Interceptor: Router instance not set. Falling back to window.location.href for redirection.');
        window.location.href = '/login'; // Full page reload
      } else {
        // This case should ideally not be hit for a 401 from an Axios response (as 401s come from client-side requests)
        console.error('Axios Interceptor: Cannot redirect. Neither router nor window is available for a client-side 401.');
      }

      // Important: Reject the promise of the original request to stop further processing
      // and indicate that the request failed due to authentication.
      return Promise.reject(error);
    }

    // For any other non-401 errors, just re-throw them for specific error handling elsewhere
    return Promise.reject(error);
  }
);

export default axiosInstance;