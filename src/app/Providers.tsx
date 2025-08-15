// src/app/Providers.tsx
'use client'; // This is a Client Component

import { Provider } from 'react-redux'; // Redux Provider
import { store, AppDispatch } from '@/store'; // Your Redux store and AppDispatch type
import { useRouter } from 'next/navigation'; // Next.js App Router hook
import { useDispatch } from 'react-redux'; // Redux hook

// Import the setter functions for your Axios interceptor
import { setRouterInstance, setDispatchInstance } from '@/lib/axiosInstance'; // Adjust path

// Define a separate client component to use the hooks and inject instances
function ClientSideReduxSetup({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();

  // Now, these setters are called within a component that is a child of <Provider> (conceptually)
  // because this entire `ClientSideReduxSetup` component will be rendered *inside* the Redux Provider.
  // This is a subtle but critical point for correct hook usage with context.
  setRouterInstance(router);
  setDispatchInstance(dispatch);

  return <>{children}</>;
}

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    // Wrap your entire application with the Redux Provider first
    <Provider store={store}>
      {/*
        Now, render the ClientSideReduxSetup component.
        It will have access to the Redux context from the Provider above it.
      */}
      <ClientSideReduxSetup>
        {children}
      </ClientSideReduxSetup>
    </Provider>
  );
}