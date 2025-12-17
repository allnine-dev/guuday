"use client";

import { SessionProvider } from "next-auth/react";
import { RevenueCatProvider } from "./revenuecat-provider";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "react-hot-toast";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <ThemeProvider>
        <RevenueCatProvider>
          {children}
          <Toaster />
        </RevenueCatProvider>
      </ThemeProvider>
    </SessionProvider>
  );
}
