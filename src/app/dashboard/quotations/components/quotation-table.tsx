import { useState } from "react";
import { Quotation } from "@/types/quotation";
import { downloadQuotationPDF } from "@/app/utils/pdfUtils";

interface QuotationTableProps {
  quotations: Quotation[];
  loading: boolean;
  onView: (quotation: Quotation) => void;
  onEdit: (quotation: Quotation) => void;
  onDelete: (quotation: Quotation) => void;
  limit?: number;
  pageSize?: number;
  enablePagination?: boolean;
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
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Quote No
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Date
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Client
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Total
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Status
                </th>
                <th className="text-center py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent"></div>
                    <p className="text-gray-500 text-sm">
                      Loading quotations...
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (quotations.length === 0) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100">
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Quote No
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Date
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Client
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Total
                </th>
                <th className="text-left py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Status
                </th>
                <th className="text-center py-4 px-6 font-medium text-sm text-gray-700 bg-gray-50">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={6} className="py-12 text-center">
                  <div className="flex flex-col items-center space-y-3">
                    <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
                      <svg
                        className="w-8 h-8 text-gray-400"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={1.5}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                    </div>
                    <div>
                      <p className="text-gray-900 font-medium">
                        No quotations found
                      </p>
                      <p className="text-gray-500 text-sm">
                        Create your first quotation to get started
                      </p>
                    </div>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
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

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "pending":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "approved":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "rejected":
        return "bg-red-50 text-red-700 border-red-200";
      default:
        return "bg-gray-50 text-gray-700 border-gray-200";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-center py-4 px-6 font-medium text-lg  text-white bg-primaryBlue">
                Quote No
              </th>
              <th className="text-center py-4 px-6 font-medium text-lg  text-white bg-primaryBlue">
                Date
              </th>
              <th className="text-center py-4 px-6 font-medium text-lg  text-white bg-primaryBlue">
                Client
              </th>
              <th className="text-center py-4 px-6 font-medium text-lg  text-white bg-primaryBlue">
                Total
              </th>
              <th className="text-center py-4 px-6 font-medium text-lg  text-white bg-primaryBlue">
                Status
              </th>
              <th className="text-center py-4 px-6 font-medium text-lg  text-white bg-primaryBlue">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {displayed.map((q, index) => (
              <tr
                key={q.id}
                className={`hover:bg-secondaryBlue transition-colors duration-150 ${
                  index % 2 === 0 ? "bg-white" : "bg-gray-50/30"
                }`}
              >
                <td className="py-4 px-6">
                  <span className="font-medium text-gray-900">{q.quoteNo}</span>
                </td>
                <td className="py-4 px-6">
                  <span className="text-gray-600">
                    {new Date(q.quoteDate).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                  </span>
                </td>
                <td className="py-4 px-6 text-center">
                  <div className="max-w-[10rem]">
                    <p className="text-gray-900 truncate" title={q.quoteTo}>
                      {q.quoteTo}
                    </p>
                  </div>
                </td>
                <td className="py-4 px-6">
                  <span className="font-semibold text-gray-900">
                    PKR {q.grandTotal?.toLocaleString()}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <span
                    className={`inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium border ${getStatusColor(
                      q.status
                    )}`}
                  >
                    <span
                      className={`w-1.5 h-1.5 rounded-full mr-2 ${
                        q.status === "pending"
                          ? "bg-amber-400"
                          : q.status === "approved"
                          ? "bg-emerald-400"
                          : "bg-red-400"
                      }`}
                    ></span>
                    {q.status.charAt(0).toUpperCase() + q.status.slice(1)}
                  </span>
                </td>
                <td className="py-4 px-6">
                  <div className="flex items-center justify-center space-x-2">
                    <button
                      onClick={() => onView(q)}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 border border-blue-200 rounded-lg hover:bg-blue-100 hover:border-blue-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1"
                      title="View quotation"
                    >
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                        />
                      </svg>
                      View
                    </button>
                    <button
                      onClick={() => onEdit(q)}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg hover:bg-emerald-100 hover:border-emerald-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-1"
                      title="Edit quotation"
                    >
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                        />
                      </svg>
                      Edit
                    </button>
                    <button
                      onClick={() => downloadQuotationPDF(q)}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-purple-700 bg-purple-50 border border-purple-200 rounded-lg hover:bg-purple-100 hover:border-purple-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-1"
                      title="Download PDF"
                    >
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      PDF
                    </button>
                    <button
                      onClick={() => onDelete(q)}
                      className="inline-flex items-center px-3 py-1.5 text-xs font-medium text-red-700 bg-red-50 border border-red-200 rounded-lg hover:bg-red-100 hover:border-red-300 transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-1"
                      title="Delete quotation"
                    >
                      <svg
                        className="w-3 h-3 mr-1"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                        />
                      </svg>
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer */}
      {!enablePagination && limit && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex justify-end">
            <span className="inline-flex items-center px-3 py-1 rounded-lg text-sm font-medium bg-blue-50 text-blue-700 border border-blue-200">
              <svg
                className="w-4 h-4 mr-2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
                />
              </svg>
              Showing {Math.min(quotations.length, limit)} of{" "}
              {quotations.length} quotations
            </span>
          </div>
        </div>
      )}

      {enablePagination && (
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600">
                Showing{" "}
                <span className="font-medium">
                  {(currentPage - 1) * pageSize + 1}
                </span>{" "}
                to{" "}
                <span className="font-medium">
                  {Math.min(currentPage * pageSize, sorted.length)}
                </span>{" "}
                of <span className="font-medium">{sorted.length}</span>{" "}
                quotations
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(p - 1, 1))}
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg
                  className="w-4 h-4 mr-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                Previous
              </button>
              <span className="text-sm text-gray-600 px-2">
                Page {currentPage} of {totalPages}
              </span>
              <button
                disabled={currentPage === totalPages}
                onClick={() =>
                  setCurrentPage((p) => Math.min(p + 1, totalPages))
                }
                className="inline-flex items-center px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-1 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
                <svg
                  className="w-4 h-4 ml-1"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
