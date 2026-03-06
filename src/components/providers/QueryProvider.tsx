/**
 * src/components/providers/QueryProvider.tsx
 * Wraps the app with TanStack Query's QueryClientProvider.
 * Must be a Client Component — cannot be in a Server Component.
 *
 * Global defaults:
 *   staleTime     5 minutes  — data is fresh for 5 min before background refetch
 *   gcTime        10 minutes — inactive queries removed from cache after 10 min
 *   retry         2          — retry failed queries twice with exponential backoff
 *   refetchOnWindowFocus  false in dev, true in prod
 */

"use client";

import { useState } from "react";
import {
  QueryClient,
  QueryClientProvider,
  isServer,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Data stays "fresh" for 5 minutes — won't trigger background refetch
        staleTime: 5 * 60 * 1_000,
        // Keep unused query data in cache for 10 minutes
        gcTime: 10 * 60 * 1_000,
        // Retry twice on failure (exponential backoff built into RQ)
        retry: 2,
        // Don't hammer the server every time the user switches tabs (dev)
        refetchOnWindowFocus: process.env.NODE_ENV === "production",
      },
      mutations: {
        retry: 0, // Mutations should not auto-retry
      },
    },
  });
}

// ── Singleton for Server Components (RSC) ────────────────────────
// On the server there's no global state between requests, so we
// create a new QueryClient per request. On the client, use state
// so it persists across re-renders.
let browserQueryClient: QueryClient | undefined = undefined;

function getQueryClient() {
  if (isServer) {
    return makeQueryClient();
  }
  if (!browserQueryClient) {
    browserQueryClient = makeQueryClient();
  }
  return browserQueryClient;
}

// ── Provider Component ───────────────────────────────────────────
interface QueryProviderProps {
  children: React.ReactNode;
}

export function QueryProvider({ children }: QueryProviderProps) {
  // NOTE: useState here so the QueryClient isn't re-created on every render.
  // Using getQueryClient() instead of makeQueryClient() prevents the
  // singleton from being destroyed during React strict mode double-invokes.
  const [queryClient] = useState(getQueryClient);

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      {/* DevTools only rendered in development */}
      {process.env.NODE_ENV === "development" && (
        <ReactQueryDevtools
          initialIsOpen={false}
          buttonPosition="bottom-right"
        />
      )}
    </QueryClientProvider>
  );
}
