// src/hooks/useUserActivity.ts
'use client'; // This hook is for client-side use only

import { useEffect, useState, useRef, useCallback } from 'react';

interface UseUserActivityOptions {
  // Duration in milliseconds after which user is considered inactive and `onInactive` is called (e.g., logout).
  inactivityTimeoutMs?: number;
  // Interval in milliseconds for sending proactive "keep-alive" pings to the backend (e.g., token refresh).
  keepAliveIntervalMs?: number;

  // Callback function to execute when user is detected as inactive (e.g., calling AuthService.logout).
  onInactive: () => void;
  // Callback function to execute for periodic "keep-alive" pings (e.g., calling AuthService.tokenKeepAlive).
  onKeepAlive: () => Promise<void>;
  // Optional callback for when the user's active status changes (e.g., for updating UI warnings).
  onActiveStatusChange?: (isActive: boolean) => void;
}

/**
 * Custom hook to monitor user activity for session management and token refreshing.
 * It manages two main timers: one for detecting overall inactivity leading to logout,
 * and another for proactively sending keep-alive pings to refresh the session.
 * @param options - Configuration options for the hook.
 */
export const useUserActivity = ({
  inactivityTimeoutMs = 25 * 60 * 1000, // Default: Log out after 25 minutes of inactivity
  keepAliveIntervalMs = 20 * 60 * 1000, // Default: Ping every 20 minutes for token refresh
  onInactive,
  onKeepAlive,
  onActiveStatusChange,
}: UseUserActivityOptions) => {
  const [isActive, setIsActive] = useState<boolean>(true); // Frontend's current active state (based on interaction)
  // Ref for the timer that triggers `onInactive` (e.g., logout if no activity)
  const activityTimerRef = useRef<NodeJS.Timeout | null>(null);
  // Ref for the timer that triggers periodic `onKeepAlive` pings (e.g., token refresh)
  const keepAliveTimerRef = useRef<NodeJS.Timeout | null>(null);

  /**
   * Resets the primary activity timer. Called on user interaction or successful keep-alive.
   * If the user was previously inactive, this also marks them as active.
   */
  const resetActivityTimer = useCallback(() => {
    // Clear any existing activity timer
    if (activityTimerRef.current) {
      clearTimeout(activityTimerRef.current);
    }

    // Set a new timeout for `onInactive`
    activityTimerRef.current = setTimeout(() => {
      console.log(`useUserActivity: Inactivity timeout (${inactivityTimeoutMs / (60 * 1000)} min) reached. Triggering onInactive.`);
      setIsActive(false); // Update internal state to inactive
      onActiveStatusChange?.(false); // Notify external listeners (e.g., for UI warning)
      onInactive(); // Call the provided logout handler
    }, inactivityTimeoutMs);

    // If the user was previously marked inactive, mark them active now and notify
    if (!isActive) {
      console.log('useUserActivity: User became active again. Resetting state.');
      setIsActive(true);
      onActiveStatusChange?.(true);
    }
  }, [inactivityTimeoutMs, isActive, onInactive, onActiveStatusChange]);

  /**
   * Schedules the next "keep alive" ping.
   * This timer is cleared and rescheduled on user interaction or after a ping.
   */
  const scheduleKeepAlive = useCallback(() => {
    // Clear any existing keep-alive timer
    if (keepAliveTimerRef.current) {
      clearTimeout(keepAliveTimerRef.current);
    }

    // Only schedule if `onKeepAlive` callback is provided
    if (onKeepAlive) {
      keepAliveTimerRef.current = setTimeout(async () => {
        // Only send ping if frontend considers user active AND the browser tab is visible
        if (isActive && document.visibilityState === 'visible') {
          console.log(`useUserActivity: Time for keep-alive ping (${keepAliveIntervalMs / (60 * 1000)} min interval)...`);
          try {
            await onKeepAlive(); // Execute the actual API call (e.g., token refresh)
            // If the keep-alive ping is successful, reset the main activity timer as this counts as activity
            resetActivityTimer();
            console.log('useUserActivity: Keep-alive ping successful. Activity timer reset.');
          } catch (error) {
            console.error('useUserActivity: Failed to send keep-alive ping:', error);
            // The Axios interceptor is expected to handle 401s (expired token) from this call
            // and initiate the global logout. No need to explicitly logout here.
          }
        } else {
          console.log('useUserActivity: Skipping keep-alive ping: User not active or tab not visible.');
        }
        scheduleKeepAlive(); // Reschedule for the next interval, regardless of current ping success/failure
      }, keepAliveIntervalMs);
    }
  }, [keepAliveIntervalMs, onKeepAlive, isActive, resetActivityTimer]);

  /**
   * Universal handler for various user interaction events (mousemove, keydown, etc.).
   * Resets timers if the tab is visible.
   */
  const handleUserInteraction = useCallback(() => {
    // Only reset timers if the browser tab is currently visible and active
    if (document.visibilityState === 'visible') {
      // console.log('useUserActivity: User interaction detected. Resetting timers.');
      resetActivityTimer();
      scheduleKeepAlive(); // Reschedule keep-alive as user is active
    }
  }, [resetActivityTimer, scheduleKeepAlive]);

  /**
   * Handles changes in browser tab visibility (e.g., user switches tabs, minimizes browser).
   */
  const handleVisibilityChange = useCallback(() => {
    if (document.visibilityState === 'visible') {
      console.log('useUserActivity: Tab became visible. Resetting all timers and resuming keep-alive.');
      resetActivityTimer(); // Reset inactivity timer
      scheduleKeepAlive(); // Resume keep-alive pings
    } else {
      console.log('useUserActivity: Tab became hidden. Stopping keep-alive pings, letting inactivity timer run.');
      // Stop the proactive keep-alive ping when tab is hidden, as user isn't interacting directly.
      // The main activity timer for `onInactive` continues to run.
      // If the user doesn't return, they will still be logged out after `inactivityTimeoutMs`.
      if (keepAliveTimerRef.current) {
        clearTimeout(keepAliveTimerRef.current);
      }
    }
  }, [resetActivityTimer, scheduleKeepAlive]);

  // Effect hook to set up and tear down event listeners and initial timers
  useEffect(() => {
    console.log('useUserActivity: Initializing user activity monitor.');
    // Initial setup when the component mounts
    resetActivityTimer();
    scheduleKeepAlive();

    // Attach event listeners for common user activity types
    const activityEvents = ['mousemove', 'keydown', 'click', 'scroll', 'touchstart'];
    activityEvents.forEach(event => window.addEventListener(event, handleUserInteraction));
    // Attach listener for browser tab visibility changes (crucial for accurate active/inactive state)
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // Cleanup function: remove event listeners and clear all timers when component unmounts
    return () => {
      console.log('useUserActivity: Cleaning up user activity monitor.');
      if (activityTimerRef.current) clearTimeout(activityTimerRef.current);
      if (keepAliveTimerRef.current) clearTimeout(keepAliveTimerRef.current);
      activityEvents.forEach(event => window.removeEventListener(event, handleUserInteraction));
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [handleUserInteraction, handleVisibilityChange, resetActivityTimer, scheduleKeepAlive]); // Dependencies for useEffect

  return { isActive }; // Return the current activity status if needed by other components
};