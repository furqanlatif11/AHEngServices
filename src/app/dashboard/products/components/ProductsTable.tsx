"use client";

import { useState, useMemo } from "react";
import {
  Eye,
  Edit,
  Trash2,
  Search,
  Package,
  MapPin,
  Tag,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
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
  const [query, setQuery] = useState("");
  const [filterStock, setFilterStock] = useState<"all" | "in" | "out">("all");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 50;

  // 🔍 Filter Logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesQuery =
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category?.toLowerCase().includes(query.toLowerCase()) ||
        p.location?.toLowerCase().includes(query.toLowerCase());
      const matchesStock =
        filterStock === "all"
          ? true
          : filterStock === "in"
          ? p.inStock
          : !p.inStock;
      return matchesQuery && matchesStock;
    });
  }, [query, filterStock, products]);

  // 🧮 Pagination Logic
  const totalPages = Math.ceil(filteredProducts.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const currentProducts = filteredProducts.slice(
    startIndex,
    startIndex + pageSize
  );

  const handlePrev = () => setCurrentPage((p) => Math.max(p - 1, 1));
  const handleNext = () => setCurrentPage((p) => Math.min(p + 1, totalPages));

  return (
    <div className="rounded-2xl border border-gray-200 bg-white/80 backdrop-blur-xl shadow-lg overflow-hidden">
      {/* ─── Toolbar ─────────────────────────────────────────── */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-3 p-4 border-b bg-gradient-to-r from-gray-50 to-gray-100">
        <div className="flex items-center w-full sm:w-1/2 bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm focus-within:ring-2 focus-within:ring-blue-500">
          <Search className="h-4 w-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search products..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setCurrentPage(1);
            }}
            className="w-full outline-none bg-transparent text-sm"
          />
        </div>

        <div className="flex gap-2">
          <FilterButton
            label="All"
            active={filterStock === "all"}
            onClick={() => {
              setFilterStock("all");
              setCurrentPage(1);
            }}
          />
          <FilterButton
            label="In Stock"
            active={filterStock === "in"}
            onClick={() => {
              setFilterStock("in");
              setCurrentPage(1);
            }}
          />
          <FilterButton
            label="Out of Stock"
            active={filterStock === "out"}
            onClick={() => {
              setFilterStock("out");
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* ─── Data Grid ─────────────────────────────────────────── */}
      <div className="overflow-x-auto scrollbar-thin scrollbar-thumb-gray-300">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100/90 text-gray-700 text-sm font-semibold uppercase tracking-wide">
            <tr>
              <th className="px-6 py-3 text-left w-[25%]">Product</th>
              <th className="px-6 py-3 text-center">Category</th>
              <th className="px-6 py-3 text-center">Price</th>
              <th className="px-6 py-3 text-center">Location</th>
              <th className="px-6 py-3 text-center">Status</th>
              <th className="px-6 py-3 text-center">Actions</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-gray-100 text-sm">
            <AnimatePresence>
              {currentProducts.map((p, index) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: index * 0.02 }}
                  className="hover:bg-blue-50 transition-all duration-200"
                >
                  {/* Product Name + Description */}
                  <td className="px-6 py-3 max-w-[300px]">
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white shadow-inner mt-1">
                        <Package className="h-5 w-5" />
                      </div>
                      <div className="flex flex-col">
                        <p
                          className="font-medium text-gray-900 truncate max-w-[200px]"
                          title={p.name}
                        >
                          {p.name}
                        </p>
                        {p.description && (
                          <p
                            className="text-xs text-gray-500  truncate line-clamp-1 max-w-[240px]"
                            title={p.description}
                          >
                            {p.description}
                          </p>
                        )}
                        {/* <p className="text-[11px] text-gray-400 mt-0.5">{p.id.slice(0, 6)}</p> */}
                      </div>
                    </div>
                  </td>

                  {/* Category */}
                  <td className="px-6 py-3 text-center text-gray-700">
                    <div className="flex justify-center items-center gap-1.5">
                      <Tag className="h-3.5 w-3.5 text-gray-400" />
                      {p.category || "—"}
                    </div>
                  </td>

                  {/* Price */}
                  <td className="px-6 py-3 text-center font-semibold text-gray-800 whitespace-nowrap">
                    PKR {p.price.toLocaleString()}
                  </td>

                  {/* Location */}
                  <td className="px-6 py-3 text-center text-gray-600 whitespace-nowrap">
                    <div className="flex justify-center items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      {p.location || "N/A"}
                    </div>
                  </td>

                  {/* Stock */}
                  <td className="px-6 py-3 text-center">
                    {p.inStock ? (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700 border border-green-300">
                        In Stock
                      </span>
                    ) : (
                      <span className="px-3 py-1 rounded-full text-xs font-medium bg-red-100 text-red-700 border border-red-300">
                        Out of Stock
                      </span>
                    )}
                  </td>

                  {/* Actions */}
                  <td className="px-6 py-3 text-center">
                    <div className="flex justify-center gap-2">
                      <IconButton
                        title="View"
                        icon={<Eye className="h-4 w-4" />}
                        color="text-blue-600 hover:bg-blue-100"
                        onClick={() => onView(p)}
                      />
                      <IconButton
                        title="Edit"
                        icon={<Edit className="h-4 w-4" />}
                        color="text-indigo-600 hover:bg-indigo-100"
                        onClick={() => onEdit(p)}
                      />
                      <IconButton
                        title="Delete"
                        icon={<Trash2 className="h-4 w-4" />}
                        color="text-red-600 hover:bg-red-100"
                        onClick={() => onDelete(p)}
                      />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>

        {currentProducts.length === 0 && (
          <div className="text-center py-10 text-gray-500 text-sm">
            No products match your search or filters.
          </div>
        )}
      </div>

      {/* ─── Pagination ─────────────────────────────────────────── */}
      {filteredProducts.length > pageSize && (
        <div className="flex justify-between items-center px-6 py-4 bg-gray-50 border-t">
          <p className="text-sm text-gray-600">
            Showing {startIndex + 1}–
            {Math.min(startIndex + pageSize, filteredProducts.length)} of{" "}
            {filteredProducts.length}
          </p>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrev}
              disabled={currentPage === 1}
              className="p-2 rounded-md border text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <span className="text-sm text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={handleNext}
              disabled={currentPage === totalPages}
              className="p-2 rounded-md border text-gray-600 disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-100"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ─── Filter Button ─────────────────────────── */
function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200 ${
        active
          ? "bg-blue-600 text-white border-blue-600 shadow-sm"
          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
      }`}
    >
      {label}
    </button>
  );
}

/* ─── Icon Button ─────────────────────────── */
function IconButton({
  title,
  icon,
  color,
  onClick,
}: {
  title: string;
  icon: React.ReactNode;
  color: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      title={title}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`p-2 rounded-md transition-colors duration-150 ${color}`}
    >
      {icon}
    </motion.button>
  );
}
