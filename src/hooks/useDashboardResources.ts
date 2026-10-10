"use client";

import { useQuery } from "@tanstack/react-query";
import type { Client } from "@/types/clients";
import type { DeliveryChallan } from "@/types";
import type { Product } from "@/types/products";

export const DASHBOARD_QUERY_KEYS = {
  clients: ["clients"] as const,
  products: ["products"] as const,
  purchaseOrders: ["purchase-orders"] as const,
  deliveryChallans: ["delivery-challans"] as const,
  quotations: ["quotations"] as const,
};

const RESOURCE_STALE_TIME = 2 * 60 * 1000;

async function fetchResource<T>(url: string, resource: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`Failed to load ${resource} (${response.status})`);
  }
  return response.json() as Promise<T>;
}

export function useDashboardClients() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.clients,
    queryFn: () => fetchResource<Client[]>("/api/clients", "clients"),
    staleTime: RESOURCE_STALE_TIME,
  });
}

export function useDashboardProducts<T = Product>(enabled = true) {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.products,
    queryFn: () => fetchResource<T[]>("/api/products/create", "products"),
    staleTime: RESOURCE_STALE_TIME,
    enabled,
  });
}

export function useDashboardPurchaseOrders<T>(enabled = true) {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.purchaseOrders,
    queryFn: () => fetchResource<T[]>("/api/purchase-orders", "purchase orders"),
    staleTime: RESOURCE_STALE_TIME,
    enabled,
  });
}

export function useDashboardDeliveryChallans() {
  return useQuery({
    queryKey: DASHBOARD_QUERY_KEYS.deliveryChallans,
    queryFn: () =>
      fetchResource<DeliveryChallan[]>(
        "/api/delivery-challan",
        "delivery challans",
      ),
    staleTime: RESOURCE_STALE_TIME,
  });
}
