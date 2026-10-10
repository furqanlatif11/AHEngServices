"use client";

import { useState, useMemo } from "react";
import { Quotation } from "@/types/quotation";
import { useQuotations } from "@/hooks/useQuotation";
import QuotationSummaryCards from "./components/summary-cards";
import QuotationTable from "./components/quotation-table";
import ViewQuotationModal from "./components/view-quotation-modal";
import EditQuotationModal from "./components/edit-quotation-modal";
import DeleteQuotationModal from "./components/delete-quotation-modal";
import Link from "next/link";
import { AlertCircle, Plus, RotateCw, Search } from "lucide-react";
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
  DashboardState,
  DashboardTableSkeleton,
} from "../components/common/DashboardPrimitives";

export default function QuotationsPage() {
  const {
    quotations,
    loading,
    error,
    fetchQuotations,
    deleteQuotation,
    updateQuotation,
  } = useQuotations();

  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState<string>("");
  const [viewQuotation, setViewQuotation] = useState<Quotation | null>(null);
  const [editQuotation, setEditQuotation] = useState<Quotation | null>(null);
  const [deleteQuotationModal, setDeleteQuotationModal] =
    useState<Quotation | null>(null);

  // Extract unique years from quotations
  const years = useMemo(() => {
    if (!quotations) return [];
    const set = new Set(
      quotations.map((q) => new Date(q.createdAt).getFullYear().toString()),
    );
    return Array.from(set).sort((a, b) => Number(b) - Number(a)); // Sort DESC
  }, [quotations]);

  // Apply filters
  const yearQuotations = useMemo(() => {
    return quotations.filter((q) => {
      const matchesYear =
        yearFilter === "" ||
        new Date(q.createdAt).getFullYear().toString() === yearFilter;
      return matchesYear;
    });
  }, [quotations, yearFilter]);

  const filteredQuotations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return yearQuotations.filter(
      (quotation) =>
        !normalizedSearch ||
        [quotation.quoteNo, quotation.quoteTo].some((field) =>
          field?.toLowerCase().includes(normalizedSearch),
        ),
    );
  }, [yearQuotations, search]);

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
    <DashboardPage>
      <DashboardPageHeader
        title="Quotations"
        description="Create and manage customer quotations."
        eyebrow="Sales"
        actions={
          <Link
            href="/dashboard/quotations/create-quotation"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            <Plus className="h-4 w-4" />
            New quotation
          </Link>
        }
      />
      <QuotationSummaryCards quotations={yearQuotations} />

      <DashboardPanel
        title="Quotation register"
        description={`${filteredQuotations.length} ${
          filteredQuotations.length === 1 ? "quotation" : "quotations"
        }${yearFilter ? ` in ${yearFilter}` : ""}`}
        actions={
          <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <label className="relative block sm:w-72">
              <Search
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Search quote or client"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="min-h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/15"
                aria-label="Search quotations"
              />
            </label>
            <label className="flex min-h-10 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-sm text-muted">
              <span>Year</span>
              <select
                id="yearFilter"
                value={yearFilter}
                onChange={(event) => setYearFilter(event.target.value)}
                className="min-w-20 bg-transparent font-medium text-text outline-none"
              >
                <option value="">All</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}
                  </option>
                ))}
              </select>
            </label>
          </div>
        }
        contentClassName="p-0"
      >
        {loading ? (
          <DashboardTableSkeleton label="quotations" rows={6} columns={6} />
        ) : error ? (
          <DashboardState
            icon={AlertCircle}
            title="Unable to load quotations"
            description={error.message}
            variant="error"
            action={
              <button
                type="button"
                onClick={() => void fetchQuotations()}
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-medium text-text hover:bg-canvas"
              >
                <RotateCw className="h-4 w-4" />
                Retry
              </button>
            }
          />
        ) : (
          <QuotationTable
            loading={false}
            limit={15}
            quotations={filteredQuotations}
            onView={(quotation) => setViewQuotation(quotation)}
            onEdit={(quotation) => setEditQuotation(quotation)}
            onDelete={(quotation) => setDeleteQuotationModal(quotation)}
          />
        )}
      </DashboardPanel>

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
    </DashboardPage>
  );
}
