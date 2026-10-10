"use client";

import { useState } from "react";
import {
  Eye,
  Edit,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Package,
  AlertCircle,
  CheckCircle,
} from "lucide-react";
import { Product } from "@/types/products";

interface ProductsTableProps {
  products: Product[];
  onView: (product: Product) => void;
  onEdit: (product: Product) => void;
  onDelete: (product: Product) => void;
}

export default function ProductsTable({
  products,
  onView,
  onEdit,
  onDelete,
}: ProductsTableProps) {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 30;

  // 🧮 Pagination Logic
  const startIndex = (currentPage - 1) * pageSize;
  const currentProducts = products.slice(startIndex, startIndex + pageSize);
  const totalPages = Math.ceil(products.length / pageSize);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[760px] border-collapse" style={{ tableLayout: "fixed" }}>
          <colgroup>
            <col style={{ width: "80px" }} />
            <col style={{ width: "auto" }} />
            <col style={{ width: "140px" }} />
            <col style={{ width: "130px" }} />
            <col style={{ width: "140px" }} />
            <col style={{ width: "130px" }} />
          </colgroup>
          <thead className="border-b border-line bg-canvas">
            <tr>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Serial #
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Product Details
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Category
              </th>
              <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wide text-muted">
                Price
              </th>
              {/* <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase tracking-wide">
                Location
              </th> */}
              <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-muted">
                Status
              </th>
              <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wide text-muted">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
              {currentProducts.map((product, idx) => (
                <tr
                  key={product.id}
                  className="transition-colors hover:bg-brand-soft/40"
                >
                  {/* Serial Number */}
                  <td className="overflow-hidden px-5 py-4">
                    <span className="text-sm font-semibold text-text">
                      {`#${(startIndex + idx + 1).toString().padStart(4, "0")}`}
                    </span>
                  </td>

                  {/* Product Details */}
                  <td className="overflow-hidden px-5 py-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-brand-soft">
                        <Package className="h-5 w-5 text-brand" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium text-text">
                          {product.name}
                        </p>
                        {product.description && (
                          <p className="truncate text-xs text-muted">
                            {product.description}
                          </p>
                        )}
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="overflow-hidden px-5 py-4">
                    <span className="inline-block truncate rounded-full bg-canvas px-2.5 py-1 text-xs text-muted">
                      {product.category || "—"}
                    </span>
                  </td>

                  {/* Price */}
                  <td className="overflow-hidden px-5 py-4">
                    <span className="text-sm font-semibold text-text">
                      PKR {product.price.toLocaleString()}
                    </span>
                  </td>

                  {/* Location */}
                  {/* <td className="px-6 py-4 whitespace-nowrap">
                    <span className="text-sm text-gray-700">
                      {product.location || "—"}
                    </span>
                  </td> */}

                  {/* Status */}
                  <td className="overflow-hidden px-5 py-4 text-center">
                    {product.inStock ? (
                      <div className="flex items-center justify-center gap-2">
                        <CheckCircle className="h-4 w-4 flex-shrink-0 text-success" />
                        <span className="truncate rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
                          In Stock
                        </span>
                      </div>
                    ) : (
                      <div className="flex items-center justify-center gap-2">
                        <AlertCircle className="h-4 w-4 flex-shrink-0 text-rose-600" />
                        <span className="truncate rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700">
                          Out of Stock
                        </span>
                      </div>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="overflow-hidden px-5 py-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onView(product)}
                        className="flex-shrink-0 rounded-md p-1.5 text-muted transition-colors hover:bg-brand-soft hover:text-brand"
                        title="View"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onEdit(product)}
                        className="flex-shrink-0 rounded-md p-1.5 text-muted transition-colors hover:bg-brand-soft hover:text-brand"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => onDelete(product)}
                        className="flex-shrink-0 rounded-md p-1.5 text-muted transition-colors hover:bg-rose-50 hover:text-rose-600"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex flex-col gap-3 border-t border-line bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="text-sm text-muted">
            Showing <span className="font-semibold text-text">{startIndex + 1}</span> to{" "}
            <span className="font-semibold text-text">
              {Math.min(startIndex + pageSize, products.length)}
            </span>{" "}
            of <span className="font-semibold text-text">{products.length}</span> products
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-text transition-colors hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex gap-1">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter((page) => {
                  const distance = Math.abs(page - currentPage);
                  return page === 1 || page === totalPages || distance <= 1;
                })
                .map((page, idx, arr) => {
                  const prev = arr[idx - 1];
                  const showEllipsis = prev && page - prev > 1;

                  return (
                    <div key={page} className="flex items-center gap-1">
                      {showEllipsis && <span className="text-muted">...</span>}
                      <button
                        onClick={() => setCurrentPage(page)}
                        className={`px-2.5 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                          currentPage === page
                            ? "bg-brand text-white"
                            : "border border-line bg-surface text-text hover:bg-canvas"
                        }`}
                      >
                        {page}
                      </button>
                    </div>
                  );
                })}
            </div>

            <button
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              className="rounded-lg border border-line bg-surface px-3 py-1.5 text-sm font-medium text-text transition-colors hover:bg-canvas disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

