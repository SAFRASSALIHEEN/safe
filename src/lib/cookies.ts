// src/constants/localService.ts

import { LocalCookies } from '@/constants/localService';
import { deleteCookie, getCookie, setCookie } from 'cookies-next';



/**
 * Helper to set an authentication token (or any cookie) with an expiration.
 * @param key The name of the cookie.
 * @param value The value to store in the cookie.
 * @param expirationDurationMinutes The duration in minutes until the cookie expires. Defaults to 28 minutes.
 */
export const setAuthTokenWithExpiration = (
  key: string,
  value: string,
  expirationDurationMinutes: number = 28 // Default to 28 minutes to align with your token lifecycle
): void => {
  // If no value is provided, delete the cookie
  if (!value) {
    deleteCookie(key, { path: '/' });
    return;
  }
  
  const expirationDate = new Date();
  expirationDate.setMinutes(expirationDate.getMinutes() + expirationDurationMinutes);

  setCookie(key, value, {
    secure: process.env.NODE_ENV === 'production', // Use secure in production for HTTPS
    sameSite: 'lax', // Recommended for auth tokens for CSRF protection
    expires: expirationDate, // Set the expiration date
    path: '/', // Make the cookie accessible across the entire site
  });
};

/**
 * Helper to remove the main authentication token cookie.
 */
export const removeAuthToken = (): void => {
  deleteCookie(LocalCookies.authToken, { path: '/' });
};

/**
 * Helper to get the main authentication token from cookies.
 * @returns The token string or undefined if not found.
 */
export const getAuthToken = (): string | undefined => {
  return getCookie(LocalCookies.authToken) as string | undefined;
};