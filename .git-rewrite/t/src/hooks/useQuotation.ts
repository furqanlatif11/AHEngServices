"use client";

import { useState, useEffect } from "react";
import { Quotation } from "@/types/quotation";

export function useQuotations() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchQuotations = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/create-quotation");
      if (!res.ok) throw new Error("Failed to fetch quotations");
      const data = await res.json();
      setQuotations(data.quotations || []);
    } catch (err) {
      console.error("Error fetching quotations:", err);
    } finally {
      setLoading(false);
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

  useEffect(() => {
    fetchQuotations();
  }, []);

  return {
    quotations,
    loading,
    fetchQuotations,
    deleteQuotation,
    updateQuotation,
  };
}