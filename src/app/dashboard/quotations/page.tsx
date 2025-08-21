"use client";

import { useState, useMemo } from "react";
import { Quotation } from "@/types/quotation";
import { useQuotations } from "@/hooks/useQuotation";
import QuotationSummaryCards from "./components/summary-cards";
import QuotationTable from "./components/quotation-table";
import ViewQuotationModal from "./components/view-quotation-modal";
import EditQuotationModal from "./components/edit-quotation-modal";
import DeleteQuotationModal from "./components/delete-quotation-modal";

export default function QuotationsPage() {
  const { quotations, loading, deleteQuotation, updateQuotation } =
    useQuotations();

  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState<string>(""); // NEW: Year filter
  const [viewQuotation, setViewQuotation] = useState<Quotation | null>(null);
  const [editQuotation, setEditQuotation] = useState<Quotation | null>(null);
  const [deleteQuotationModal, setDeleteQuotationModal] =
    useState<Quotation | null>(null);

  // Extract unique years from quotations
  const years = useMemo(() => {
    if (!quotations) return [];
    const set = new Set(
      quotations.map((q) => new Date(q.createdAt).getFullYear().toString())
    );
    return Array.from(set).sort((a, b) => Number(b) - Number(a)); // Sort DESC
  }, [quotations]);

  // Apply filters
  const filteredQuotations = useMemo(() => {
    return quotations.filter((q) => {
      const matchesSearch = [q.quoteNo, q.quoteTo].some((field) =>
        field?.toLowerCase().includes(search.toLowerCase())
      );

      const matchesYear =
        yearFilter === "" ||
        new Date(q.createdAt).getFullYear().toString() === yearFilter;

      return matchesSearch && matchesYear;
    });
  }, [quotations, search, yearFilter]);

  const handleDelete = async (id: string) => {
    try {
      await deleteQuotation(id);
      setDeleteQuotationModal(null);
    } catch (err) {
      console.error("Failed to delete quotation:", err);
    }
  };

  const handleUpdate = async (updated: Quotation) => {
    try {
      await updateQuotation(updated);
      setEditQuotation(null);
    } catch (err) {
      console.error("Failed to update quotation:", err);
    }
  };

  return (
    <div className="p-6 bg-white rounded-2xl shadow">
      <h1 className="text-3xl font-bold mb-4">Quotations</h1>
      <QuotationSummaryCards quotations={filteredQuotations} />

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by Quote No or Client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full max-w-md p-3 border border-gray-300 rounded"
        />

        {/* Year Filter */}
        <div className="flex items-center gap-2">
          <label htmlFor="yearFilter">Filter By Year</label>
          <select
            value={yearFilter}
            onChange={(e) => setYearFilter(e.target.value)}
            className="border rounded-lg px-5 py-2"
          >
            <option value="">All</option>
            {years.map((year) => (
              <option key={year} value={year}>
                {year}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <div>Loading quotations...</div>
      ) : (
        <QuotationTable
          loading={loading}
           limit={15}
          quotations={quotations.filter((q) =>
            [q.quoteNo, q.quoteTo].some((field) =>
              field?.toLowerCase().includes(search.toLowerCase())
            )
          )}
          onView={(quotation) => setViewQuotation(quotation)}
          onEdit={(quotation) => setEditQuotation(quotation)}
          onDelete={(quotation) => setDeleteQuotationModal(quotation)}
        />
      )}

      {viewQuotation && (
        <ViewQuotationModal
          quotation={viewQuotation}
          onClose={() => setViewQuotation(null)}
        />
      )}

      {editQuotation && (
        <EditQuotationModal
          quotation={editQuotation}
          onClose={() => setEditQuotation(null)}
          onUpdate={handleUpdate}
        />
      )}

      {deleteQuotationModal && (
        <DeleteQuotationModal
          quotation={deleteQuotationModal}
          onClose={() => setDeleteQuotationModal(null)}
          onDelete={handleDelete}
        />
      )}
    </div>
  );
}
