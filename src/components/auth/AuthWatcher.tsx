'use client';
// // 'use client';

// // import { useEffect, useState } from 'react';
// // import { useRouter, usePathname } from 'next/navigation';
// // import { getCookie } from 'cookies-next'; 
// // import { LocalCookies } from '@/constants/localService';

// // interface AuthWatcherProps {
// //   loginPath?: string;
// //   protectedPaths?: string[]; // Optional: if you want to limit where this watcher runs
// // }

// // const AuthWatcher: React.FC<AuthWatcherProps> = ({
// //   loginPath = '/login',
// //   protectedPaths,
// // }) => {
// //   const router = useRouter();
// //   const pathname = usePathname();
// //   const [isClient, setIsClient] = useState(false); // To ensure useEffect runs only on client

// //   useEffect(() => {
// //     setIsClient(true); // Mark as client-side

// //     const checkAuth = () => {
// //       // Use cookies-next or a similar library for client-side cookie access
// //       const token = getCookie(LocalCookies.authToken); // Use the same key as your server-side token

// //       // If the path is protected and no token is found, redirect
// //       const shouldCheck = !protectedPaths || protectedPaths.some(path => pathname.startsWith(path));

// //       if (isClient && shouldCheck && !token && pathname !== loginPath && !pathname.startsWith('/login/')) {
// //         console.log('Token expired or missing, redirecting to login...');
// //         router.replace(loginPath); // Use replace to prevent going back to the protected page
// //       }
// //     };

// //     // Run immediately on mount
// //     checkAuth();

// //     // Set up interval for continuous checking
// //     const interval = setInterval(checkAuth, 1000); // Check every 1 second

// //     // Clean up interval on unmount
// //     return () => clearInterval(interval);
// //   }, [router, pathname, loginPath, protectedPaths, isClient]); // Dependencies

// //   return null; // This component doesn't render any UI
// // };

// // export default AuthWatcher;


// // components/auth/AuthWatcher.tsx
// 'use client'; // <-- Essential: This marks it as a Client Component

// import { useUserActivity } from '@/hooks/useUserActivity'; // Adjust path if needed
// import axiosInstance from '@/lib/axiosInstance'; // Adjust path if needed
// import { deleteCookie } from 'cookies-next'; // For clearing the token cookie
// import { LocalCookies } from '@/constants/localService'; // Your cookie name constant
// import { useRouter } from 'next/navigation'; // For client-side navigation
// import { AuthService } from '@/services/authService';
// import { useDispatch } from 'react-redux';
// import { AppDispatch } from '@/store';

// /**
//  * AuthWatcher Component
//  * Monitors user activity, sends keep-alive pings, and handles logout on inactivity or token expiration.
//  * This component runs entirely on the client side after hydration.
//  */
// export default function AuthWatcher() {
//   const router = useRouter();
//   const dispatch = useDispatch<AppDispatch>();

//   // --- Callback for when the user is truly inactive (frontend detected) ---
//   const handleLogout = async () => {
//         await AuthService.logout(dispatch, router);
//       };

//   // --- Callback to send the "keep alive" ping to the Django backend ---
//   const sendBackendKeepAlivePing = async () => {
//     try {
//       await AuthService.tokenKeepAlive() // Example: Replace with a suitable endpoint
//     } catch (error) {
//       console.error('AuthWatcher: Keep-alive ping failed (details handled by interceptor or other error):', error);
//     }
//   };

//   // --- Initialize the useUserActivity hook ---
//   useUserActivity({
//     inactivityTimeoutMs: 2 * 60 * 1000,
//     keepAliveIntervalMs: 1 * 60 * 1000,
//     onInactive: handleLogout,
//     onKeepAlive: sendBackendKeepAlivePing,
//     onActiveStatusChange: (status) => {
//       // console.log(`AuthWatcher: User activity status: ${status ? 'Active' : 'Inactive'} (frontend)`);
//     }
//   });

//   // This component doesn't render any visible UI elements itself;
//   // it just provides the global activity monitoring logic.
//   return null; // Render nothing visible
// }


// src/components/auth/AuthWatcher.tsx
 // This is a Client Component, essential for using hooks

import { useUserActivity } from '@/hooks/useUserActivity'; // Your custom hook for activity monitoring
import { useRouter } from 'next/navigation'; // Next.js client-side router
import { AuthService } from '@/services/authService'; // Your authentication service
import { useDispatch } from 'react-redux';
import { AppDispatch } from '@/store'; // Your Redux store's dispatch type

/**
 * AuthWatcher Component
 * Monitors user activity using the `useUserActivity` hook.
 * It initiates `AuthService.logout` on prolonged inactivity and
 * `AuthService.tokenKeepAlive` periodically to refresh the session.
 * This component runs entirely on the client side after hydration and renders nothing.
 */
export default function AuthWatcher() {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  /**
   * Callback executed when the user is detected as inactive beyond the specified timeout.
   * Triggers the comprehensive logout process via AuthService.
   */
  const handleLogout = async () => {
    console.log('AuthWatcher: Frontend detected prolonged inactivity. Triggering AuthService.logout.');
    // AuthService.logout handles clearing cookies, Redux state, and redirecting to login.
    await AuthService.logout(dispatch, router);
  };

  /**
   * Callback executed periodically to send a "keep alive" ping to the backend.
   * This attempts to refresh the authentication token to extend the session.
   */
  const sendBackendKeepAlivePing = async () => {
    try {
      console.log('AuthWatcher: Initiating proactive keep-alive ping via AuthService.tokenKeepAlive()...');
      // AuthService.tokenKeepAlive() will internally call AuthRepository.tokenKeepAliveApiRequest()
      // and update the cookie with the new token upon success.
      await AuthService.tokenKeepAlive();
    } catch (error) {
      console.error('AuthWatcher: Proactive keep-alive ping failed (details handled by interceptor or other error):', error);
      // The Axios interceptor (configured in axiosInstance.ts) is designed to catch
      // any 401s from this keep-alive call's response and trigger the full logout process itself.
      // So, no explicit logout action is needed here.
    }
  };

  /**
   * Initialize the `useUserActivity` hook with our session management logic.
   */
  useUserActivity({
    // `inactivityTimeoutMs`: Duration in milliseconds after which the user is considered inactive
    // and `handleLogout` is called. This should be around your backend token's expiry
    // (e.g., 25 minutes for a 30-min token) to ensure logout before backend expiry.
    inactivityTimeoutMs: 25* 60 * 1000, // Set to 25 minutes (25 * 60 seconds * 1000 ms)

    // `keepAliveIntervalMs`: How often to proactively ping the backend to refresh the token.
    // This *must* be less than your client-side cookie's 28-minute expiry to ensure
    // a refresh happens before the cookie itself expires.
    keepAliveIntervalMs: 20 * 60 * 1000, // Set to 20 minutes (20 * 60 seconds * 1000 ms)

    onInactive: handleLogout,           // Callback for inactivity-triggered logout
    onKeepAlive: sendBackendKeepAlivePing, // Callback for proactive token refresh
    onActiveStatusChange: (status) => {
      // Optional: You can use this callback to log activity or update UI elements
      // (e.g., showing a "session expiring soon" warning).
      // console.log(`AuthWatcher: User activity status: ${status ? 'Active' : 'Inactive'} (frontend)`);
    },
  });

  // This component does not render any visible UI elements itself.
  // Its purpose is solely to provide global activity monitoring logic.
  return null;
}