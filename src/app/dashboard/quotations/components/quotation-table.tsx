import { useState } from "react";
import { Quotation } from "@/types/quotation";
import { downloadQuotationPDF } from "@/app/utils/pdfUtils";

interface QuotationTableProps {
  quotations: Quotation[];
  loading: boolean;
  onView: (quotation: Quotation) => void;
  onEdit: (quotation: Quotation) => void;
  onDelete: (quotation: Quotation) => void;
  limit?: number; // show fixed number (no pagination)
  pageSize?: number; // results per page if paginated
  enablePagination?: boolean; // enable/disable pagination
}

export default function QuotationTable({
  quotations,
  loading,
  onView,
  onEdit,
  onDelete,
  limit,
  pageSize = 20,
  enablePagination = false,
}: QuotationTableProps) {
  const [currentPage, setCurrentPage] = useState(1);

  if (loading) {
    return (
      <div className="overflow-x-auto bg-white rounded-2xl shadow ">
        <table className="w-full text-left border-collapse">
          <thead className="bg-primaryBlue text-white text-sm uppercase tracking-wider p-6">
            <tr>
              <th className="p-4 border-b">Quote No</th>
              <th className="p-4 border-b">Date</th>
              <th className="p-4 border-b">Client</th>
              <th className="p-4 border-b">Total</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 p-6">
            <tr>
              <td colSpan={6} className="p-6 text-center text-gray-500">
                Loading...
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  if (quotations.length === 0) {
    return (
      <div className="overflow-x-auto bg-white rounded-2xl shadow ">
        <table className="w-full text-left border-collapse">
          <thead className="bg-primaryBlue text-white text-sm uppercase tracking-wider p-6">
            <tr>
              <th className="p-4 border-b">Quote No</th>
              <th className="p-4 border-b">Date</th>
              <th className="p-4 border-b">Client</th>
              <th className="p-4 border-b">Total</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600 p-6">
            <tr>
              <td colSpan={6} className="p-6 text-center text-gray-500">
                No quotations found.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  // Sort newest first
  let sorted = [...quotations].sort(
    (a, b) => new Date(b.quoteDate).getTime() - new Date(a.quoteDate).getTime()
  );

  // If fixed limit (e.g., 15) -> slice only
  if (limit && !enablePagination) {
    sorted = sorted.slice(0, limit);
  }

  // If pagination enabled
  const totalPages = enablePagination ? Math.ceil(sorted.length / pageSize) : 1;

  let displayed = sorted;
  if (enablePagination) {
    const start = (currentPage - 1) * pageSize;
    const end = start + pageSize;
    displayed = sorted.slice(start, end);
  }

  return (
    <div className="overflow-x-auto bg-white rounded-2xl shadow ">
      <table className="w-full text-left border-collapse">
        <thead className="bg-primaryBlue text-white text-sm uppercase tracking-wider p-6">
          <tr>
            <th className="p-4 border-b">Quote No</th>
            <th className="p-4 border-b">Date</th>
            <th className="p-4 border-b">Client</th>
            <th className="p-4 border-b">Total</th>
            <th className="p-4 border-b">Status</th>
            <th className="p-4 border-b text-center">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-600 p-6">
          {displayed.map((q) => (
            <tr key={q.id} className="hover:bg-gray-50 transition">
              <td className="p-4 border-b font-medium">{q.quoteNo}</td>
              <td className="p-4 border-b">
                {new Date(q.quoteDate).toLocaleDateString()}
              </td>
              <td className="p-4 border-b">{q.quoteTo}</td>
              <td className="p-4 border-b font-semibold">
                PKR {q.grandTotal?.toLocaleString()}
              </td>
              <td className="p-4 border-b">
                <span
                  className={`px-2 py-1 text-xs rounded-full ${
                    q.status === "pending"
                      ? "bg-yellow-100 text-yellow-700"
                      : q.status === "approved"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {q.status}
                </span>
              </td>
              <td className="p-4 border-b text-center space-x-2">
                <button
                  onClick={() => onView(q)}
                  className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                >
                  View
                </button>
                <button
                  onClick={() => onEdit(q)}
                  className="px-3 py-1 text-sm bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                >
                  Edit
                </button>
                <button
                  onClick={() => onDelete(q)}
                  className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                >
                  Delete
                </button>
                <button
                  onClick={() => downloadQuotationPDF(q)}
                  className="px-3 py-1 text-sm bg-purple-50 text-purple-600 rounded-lg hover:bg-purple-100"
                >
                  Download
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Footer */}
      {!enablePagination && limit && (
        <p className="text-sm text-right my-4 mr-4">
          <span className="text-primaryBlue bg-blue-100 p-2 rounded-md">
            Showing {Math.min(quotations.length, limit)}/{limit} Quotations
          </span>
        </p>
      )}

      {enablePagination && (
        <div className="flex justify-between items-center p-4 mt-4">
          <p className="text-sm text-gray-600">
            Page {currentPage} of {totalPages}
          </p>
          <div className="space-x-2">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
              className="px-3 py-1 text-sm border rounded disabled:opacity-50"
            >
              Previous
            </button>
            <button
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(p + 1, totalPages))}
              className="px-3 py-1 text-sm border rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
