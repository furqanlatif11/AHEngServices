// pages/QuotationsPage.tsx (Main refactored component)
"use client";

import { useMemo, useState } from "react";
import { Quotation } from "@/types/quotation";
import { useQuotations } from "@/hooks/useQuotation";
import QuotationTable from "../components/quotation-table";
import ViewQuotationModal from "../components/view-quotation-modal";
import EditQuotationModal from "../components/edit-quotation-modal";
import DeleteQuotationModal from "../components/delete-quotation-modal";
import Link from "next/link";
import { AlertCircle, ArrowLeft, RotateCw, Search } from "lucide-react";
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
  DashboardState,
  DashboardTableSkeleton,
} from "../../components/common/DashboardPrimitives";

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
  const [viewQuotation, setViewQuotation] = useState<Quotation | null>(null);
  const [editQuotation, setEditQuotation] = useState<Quotation | null>(null);
  const [deleteQuotationModal, setDeleteQuotationModal] =
    useState<Quotation | null>(null);
  const filteredQuotations = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return quotations.filter(
      (quotation) =>
        !normalizedSearch ||
        [quotation.quoteNo, quotation.quoteTo].some((field) =>
          field?.toLowerCase().includes(normalizedSearch),
        ),
    );
  }, [quotations, search]);

  const handleDelete = async (id: string) => {
    try {
      await deleteQuotation(id);
      setDeleteQuotationModal(null);
    } catch (err) {
      console.error("Failed to delete quotation:", err);
      // You could add a toast notification here
    }
  };
  const handleUpdate = async (updated: Quotation) => {
    try {
      await updateQuotation(updated);
      setEditQuotation(null);
    } catch (err) {
      console.error("Failed to update quotation:", err);
      // You could add a toast notification here
    }
  };

  return (
    <DashboardPage>
      <DashboardPageHeader
        title="All quotations"
        description="Search and manage your complete quotation history."
        eyebrow="Sales"
        actions={
          <Link
            href="/dashboard/quotations"
            className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-text transition hover:bg-canvas"
          >
            <ArrowLeft className="h-4 w-4" />
            Quotations overview
          </Link>
        }
      />
      <DashboardPanel
        title="Quotation register"
        description={`${filteredQuotations.length} ${
          filteredQuotations.length === 1 ? "record" : "records"
        }`}
        actions={
          <label className="relative block w-full sm:w-80">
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
        }
        contentClassName="p-0"
      >
        {loading ? (
          <DashboardTableSkeleton label="quotations" rows={8} columns={6} />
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
            quotations={filteredQuotations}
            enablePagination
            pageSize={20}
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
