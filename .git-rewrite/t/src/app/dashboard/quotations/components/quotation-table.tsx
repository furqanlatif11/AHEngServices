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
     