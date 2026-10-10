"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Quotation } from "@/types/quotation";
import { DASHBOARD_QUERY_KEYS } from "./useDashboardResources";

export const QUOTATIONS_KEY = DASHBOARD_QUERY_KEYS.quotations;

async function loadQuotations(): Promise<Quotation[]> {
  const res = await fetch("/api/create-quotation");
  if (!res.ok) {
    throw new Error(`Failed to fetch quotations (${res.status})`);
  }
  const data: { quotations?: Quotation[] } = await res.json();
  return data.quotations ?? [];
}

export function useQuotations() {
  const queryClient = useQueryClient();
  const query = useQuery({
    queryKey: QUOTATIONS_KEY,
    queryFn: loadQuotations,
    staleTime: 2 * 60 * 1000,
  });

  const fetchQuotations = async () => {
    await queryClient.invalidateQueries({ queryKey: QUOTATIONS_KEY });
  };

  const deleteQuotation = async (id: string) => {
    try {
      const res = await fetch(`/api/create-quotation/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete quotation");
      queryClient.setQueryData<Quotation[]>(QUOTATIONS_KEY, (current) =>
        current?.filter((quotation) => quotation.id !== id),
      );
    } catch (err) {
      console.error("Error deleting quotation:", err);
      throw err;
    }
  };

  const updateQuotation = async (updated: Quotation) => {
    try {
      const res = await fetch(`/api/create-quotation/${updated.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error("Failed to update quotation");
      queryClient.setQueryData<Quotation[]>(QUOTATIONS_KEY, (current) =>
        current?.map((quotation) =>
          quotation.id === updated.id ? updated : quotation,
        ),
      );
    } catch (err) {
      console.error("Error updating quotation:", err);
      throw err;
    }
  };

  return {
    quotations: query.data ?? [],
    loading: query.isPending,
    error: query.error,
    fetchQuotations,
    deleteQuotation,
    updateQuotation,
  };
}
