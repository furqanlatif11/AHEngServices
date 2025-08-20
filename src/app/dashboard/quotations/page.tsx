// pages/QuotationsPage.tsx (Main refactored component)
"use client";

import Link from "next/link";
import { useState } from "react";
import { PlusCircle } from "lucide-react";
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
  const [viewQuotation, setViewQuotation] = useState<Quotation | null>(null);
  const [editQuotation, setEditQuotation] = useState<Quotation | null>(null);
  const [deleteQuotationModal, setDeleteQuotationModal] =
    useState<Quotation | null>(null);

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
    <div className=" bg-white rounded-lg shadow-md">
      <div className="flex items-center justify-between mb-4 p-6 bg-primaryBlue text-white rounded-t-2xl">
        <h1 className="text-3xl font-bold">Quotations</h1>
      </div>
      <QuotationSummaryCards quotations={quotations} />
      <div className="mb-4 p-6">
        <input
          type="text"
          placeholder="Search quotations by quote number or client..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input input-bordered w-full max-w-md p-3 border border-gray-300 rounded"
        />
      </div>
      {loading ? (
              <article className="flex text-center items-center justify-center w-full h-full p-6">
                <article className="w-10 h-10 border-4 border-t-blue-500 border-gray-300 rounded-full animate-spin"></article>
              </article>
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
