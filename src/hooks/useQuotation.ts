"use client";

import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Quotation } from "@/types/quotation";

export const QUOTATIONS_KEY = ["quotations"] as const;

async function loadQuotations(): Promise<Quotation[]> {
  try {
    const res = await fetch("/api/create-quotation");
    if (!res.ok) throw new Error("Failed to fetch quotations");
    const data = await res.json();
    return data.quotations || [];
  } catch (err) {
    console.error("Error fetching quotations:", err);
    throw err;
  }
}

export function useQuotations() {
  const queryClient = useQueryClient();
  const query = useQuery({ queryKey: QUOTATIONS_KEY, queryFn: loadQuotations });

  const fetchQuotations = async () => {
    try {
      await queryClient.invalidateQueries({ queryKey: QUOTATIONS_KEY });
    } catch (err) {
      console.error("Error fetching quotations:", err);
    }
  };

  const deleteQuotation = async (id: string) => {
    try {
      const res = await fetch(`/api/create-quotation/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete quotation");
      await fetchQuotations(); // Refresh the list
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
      await fetchQuotations(); // Refresh the list
    } catch (err) {
      console.error("Error updating quotation:", err);
      throw err;
    }
  };

  return {
    quotations: query.data ?? [],
    loading: query.isPending,
    fetchQuotations,
    deleteQuotation,
    updateQuotation,
  };
}
