"use client";

import { useEffect, useState, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { DASHBOARD_QUERY_KEYS } from "@/hooks/useDashboardResources";

const STALE_MS = 5 * 60 * 1000;

const ANALYTICS_KEY = ["analytics"] as const;

function getInvalidationKeys(pathname: string): readonly (readonly string[])[] | null {
  if (pathname.startsWith("/api/create-quotation")) {
    return [DASHBOARD_QUERY_KEYS.quotations, ANALYTICS_KEY];
  }
  if (pathname.startsWith("/api/products")) {
    return [
      DASHBOARD_QUERY_KEYS.products,
      ["analytics", "stock-by-category"],
    ];
  }
  if (pathname.startsWith("/api/clients")) {
    return [DASHBOARD_QUERY_KEYS.clients, ["analytics", "top-clients"]];
  }
  if (pathname.startsWith("/api/purchase-orders")) {
    return [
      DASHBOARD_QUERY_KEYS.purchaseOrders,
      ["analytics", "attention"],
    ];
  }
  if (pathname.startsWith("/api/delivery-challan")) {
    return [DASHBOARD_QUERY_KEYS.deliveryChallans];
  }
  return null;
}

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

  useEffect(() => {
    const originalFetch = window.fetch;
    window.fetch = async (input, init) => {
      const res = await originalFetch(input, init);
      const method = (
        init?.method ?? (input instanceof Request ? input.method : "GET")
      ).toUpperCase();
      const requestUrl =
        typeof input === "string"
          ? input
          : input instanceof URL
            ? input.href
            : input.url;
      if (
        res.ok &&
        method !== "GET" &&
        method !== "HEAD" &&
        requestUrl.includes("/api/") &&
        !requestUrl.includes("/api/auth")
      ) {
        const pathname = new URL(requestUrl, window.location.origin).pathname;
        const keys = getInvalidationKeys(pathname);
        if (keys) {
          void Promise.all(
            keys.map((queryKey) => client.invalidateQueries({ queryKey })),
          ).catch((error) => {
            console.error(`Failed to refresh cached data after ${pathname}:`, error);
          });
        } else {
          void client.invalidateQueries().catch((error) => {
            console.error("Failed to refresh cached dashboard data:", error);
          });
        }
      }
      return res;
    };
    return () => {
      window.fetch = originalFetch;
    };
  }, [client]);

  return <QueryClientProvider client={client}>{children}</QueryClientProvider>;
}
