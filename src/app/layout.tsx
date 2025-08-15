// src/app/layout.tsx

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css"; // Your global CSS file
import { Toaster } from "sonner"; // Sonner for beautiful toasts
// Your Client Component for Redux Provider and Axios interceptor setup
import { Providers } from "./Providers";
import { NextIntlClientProvider } from "next-intl"; // For internationalization (can be client or server)
import { getLocale, getMessages } from "next-intl/server"; // Server-side functions for i18n
import { ThemeProvider } from "@/context/ThemeContext"; // Your theme provider (make sure it's client-safe if in server component)
import AuthWatcher from "@/components/auth/AuthWatcher"; // Your Client Component for activity watching
import AuthWrapper from "@/components/auth/AuthWrapper"; // Assumed Client Component for initial auth checks/redirects

// Font definitions using Next.js font optimization
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// Metadata for your application (Server-Side)
export const metadata: Metadata = {
  title: "VoiSek Web Portal",
  description: "Product from VoiSek",
  icons: {
    icon: ["src/assets/images/VoiSek-Favicon.png?v=4"],
    apple: ["src/assets/images/VoiSek-Favicon.png?v=4"],
    shortcut: ["src/assets/images/VoiSek-Favicon.png?v=4"],
  },
};

// RootLayout is a Server Component by default in Next.js App Router.
// It can asynchronously fetch data needed for server rendering.
export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Server-side fetching for internationalization messages and locale
  const messages = await getMessages();
  const locale = await getLocale();

  return (
    <html lang={locale} suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/*
          `Providers` is a Client Component that wraps Redux Provider and injects
          router/dispatch into axiosInstance. It should wrap the entire app.
        */}
        <Providers>
          {/*
            ThemeProvider: Make sure this component is compatible with Server Components
            or is itself a Client Component if it uses client-side hooks/browser APIs.
          */}
          <ThemeProvider
            attribute="class"
            defaultTheme="system"
            enableSystem
            disableTransitionOnChange
          >
            {/*
              NextIntlClientProvider: Provides messages to client components.
              It can be rendered in a Server Component.
            */}
            <NextIntlClientProvider messages={messages}>
              {/*
                AuthWrapper: Assumed Client Component for initial client-side
                authentication checks or redirects before rendering main content.
              */}
              <AuthWrapper>{children}</AuthWrapper>
              {/*
                AuthWatcher: Your Client Component that uses `useUserActivity`.
                It runs globally to monitor user activity and manage sessions.
              */}
              <AuthWatcher />
              {/* Toaster: For displaying application-wide notifications */}
              <Toaster richColors position="top-right" />
            </NextIntlClientProvider>
          </ThemeProvider>
        </Providers>
      </body>
    </html>
  );
}
