"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const STALE_MS = 5 * 60 * 1000;

export function DashboardQueryProvider({ children }: { children: ReactNode }) {
  const [client] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: STALE_MS,
            gcTime: 30 * 60 * 1000,
            retry: 1,
          },
        },
      }),
  );

  // Any successful write (POST/PUT/PATCH/DELETE) to our API marks cached data
  // stale, so existing mutation handlers keep working without changes.
  useEffect(() => {
    const originalFetch = window.fetch;
    window.fetch = async (input, init) => {
      const res = await originalFetch(input, init);
      const method = (
        init?.method ?? (input instanceof Request ? input.method : "GET")
      ).toUpperCase();
      const url =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.pathname
            : input.url;
      if (
        res.ok &&
        method !== "GET" &&
        method !== "HEAD" &&
        url.includes("/api/") &&
        !url.includes("/api/auth")
      ) {
        client.invalidateQueries();
      }
      return res;
    };
    return () => {
      window.fetch = originalFetch;
    };
  }, [client]);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
