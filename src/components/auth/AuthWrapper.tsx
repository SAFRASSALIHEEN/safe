// src/components/auth/AuthWrapper.tsx
'use client'; // This component must be a Client Component

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation'; // Import usePathname
import { useSelector } from 'react-redux';
import { selectToken, selectAuthStatus } from '@/store/slices/auth/twoFactor.Slice'; // Assuming you have these selectors

// Define routes that do NOT require authentication
const publicRoutes = ['/login', '/login/']; // Add all your public routes

export default function AuthWrapper({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname(); // Get current path
  const token = useSelector(selectToken); // Get token from Redux state
  const authStatus = useSelector(selectAuthStatus); // Get auth status from Redux state

  const [hasCheckedAuth, setHasCheckedAuth] = useState(false); // Flag to ensure we've checked auth

  useEffect(() => {
    // This effect runs only on the client.
    // Check if the current path is a public route
    const isPublicRoute = publicRoutes.includes(pathname);

    // If we're already loading or a check has already been performed, do nothing
    if (authStatus === 'loading' || hasCheckedAuth) {
        return;
    }

    // If there's no token (in Redux) and it's a protected route, redirect to login
    if (!token && !isPublicRoute) {
      console.log(`AuthWrapper: No token found for protected route '${pathname}'. Redirecting to /login.`);
      router.replace('/login');
    }

    // Set flag to indicate initial check is done
    setHasCheckedAuth(true);

  }, [token, pathname, router, authStatus, hasCheckedAuth]); // Dependencies

  // Render a loading state while we are checking authentication status
  // or if we haven't finished the initial check and it's a protected route
  if (!hasCheckedAuth && !publicRoutes.includes(pathname)) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '24px' }}>
        Loading authentication...
      </div>
    );
  }

  // If authenticated OR on a public route, render children
  return <>{children}</>;
}