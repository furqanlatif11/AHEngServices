"use client";

import { motion } from "framer-motion";
import {
  Search,
  Grid,
  List,
  Plus,
  Package,
  Tag,
  Boxes,
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  location?: string;
  inStock: boolean;
}

interface ProductsHeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  categoryFilter?: string;
  onCategoryChange?: (value: string) => void;
  categories?: string[];
  supplierFilter?: string;
  onSupplierChange?: (value: string) => void;
  suppliers?: string[];
  locationFilter?: string;
  onLocationChange?: (value: string) => void;
  locations?: string[];
  viewMode: "table" | "cards";
  setViewMode: (mode: "table" | "cards") => void;
  onAddProduct: () => void;
  products: Product[];
}

export default function ProductsHeader({
  searchQuery,
  onSearchChange,
  categoryFilter = "",
  onCategoryChange,
  categories: categoryOptions = [],
  supplierFilter = "",
  onSupplierChange,
  suppliers: supplierOptions = [],
  locationFilter = "",
  onLocationChange,
  locations: locationOptions = [],
  viewMode,
  setViewMode,
  onAddProduct,
  products,
}: ProductsHeaderProps) {
  const totalProducts = products.length;
  const inStock = products.filter((p) => p.inStock).length;
  const outOfStock = totalProducts - inStock;
  const categoryCount = new Set(
    products.map((p) => p.category || "Uncategorized")
  ).size;

  return (
    <div className="">
      {/* Header Section */}
      <div className="p-6 space-y-6">
        {/* Top Row */}
        <div className="flex flex-col lg:flex-row justify-between gap-6">
          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-xl bg-blue-50 border border-blue-100">
              <Package className="h-6 w-6 text-blue-600" />
            </div>
            <div>
              <h1 className="text-2xl font-semibold text-gray-900">
                Product Inventory
              </h1>
              <p className="text-sm text-gray-500">
                Manage stock, pricing, and availability
              </p>
            </div>
          </div>

          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              {/* Search */}
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9 pr-4 py-2.5 w-full sm:w-72 rounded-lg border border-gray-300 text-sm
                focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            {/* Category filter dropdown */}
            {categoryOptions.length > 0 && onCategoryChange && (
              <div className="relative">
                <select
                  value={categoryFilter || ""}
                  onChange={(e) => onCategoryChange(e.target.value)}
                  className="pl-3 pr-8 py-2.5 w-full sm:w-48 rounded-lg border border-gray-300 text-sm
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All categories</option>
                  {categoryOptions.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Supplier filter dropdown */}
            {supplierOptions.length > 0 && onSupplierChange && (
              <div className="relative">
                <select
                  value={supplierFilter || ""}
                  onChange={(e) => onSupplierChange(e.target.value)}
                  className="pl-3 pr-8 py-2.5 w-full sm:w-48 rounded-lg border border-gray-300 text-sm
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All suppliers</option>
                  {supplierOptions.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Location filter dropdown */}
            {locationOptions.length > 0 && onLocationChange && (
              <div className="relative">
                <select
                  value={locationFilter || ""}
                  onChange={(e) => onLocationChange(e.target.value)}
                  className="pl-3 pr-8 py-2.5 w-full sm:w-48 rounded-lg border border-gray-300 text-sm
                    focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="">All locations</option>
                  {locationOptions.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* View Toggle */}
            <div className="flex rounded-lg border border-gray-300 overflow-hidden">
              <button
                onClick={() => setViewMode("table")}
                className={`p-2.5 ${
                  viewMode === "table"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
                title="Table View"
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("cards")}
                className={`p-2.5 ${
                  viewMode === "cards"
                    ? "bg-blue-600 text-white"
                    : "bg-white text-gray-600 hover:bg-gray-50"
                }`}
                title="Card View"
              >
                <Grid className="h-4 w-4" />
              </button>
            </div>

            {/* Primary CTA */}
            <button
              onClick={onAddProduct}
              className="flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700
              text-white px-4 py-2.5 rounded-lg text-sm font-medium shadow-sm"
            >
              <Plus className="h-4 w-4" />
              Add Product
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            icon={<Package className="h-4 w-4" />}
            label="Total Products"
            value={totalProducts}
          />
          <StatCard
            icon={<Boxes className="h-4 w-4" />}
            label="In Stock"
            value={inStock}
          />
          <StatCard
            icon={<Boxes className="h-4 w-4" />}
            label="Out of Stock"
            value={outOfStock}
          />
          <StatCard
            icon={<Tag className="h-4 w-4" />}
            label="Categories"
            value={categoryCount}
          />
        </div>
      </div>
    </div>
  );
}

/* ----------------------------- */
/* Stat Card Component */
/* ----------------------------- */

function StatCard({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
}) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-4 rounded-xl border border-gray-200 bg-gray-50 p-4"
    >
      <div className="p-2.5 rounded-lg bg-white border border-gray-200 text-gray-700">
        {icon}
      </div>
      <div>
        <p className="text-lg font-semibold text-gray-900">{value}</p>
        <p className="text-xs text-gray-500">{label}</p>
      </div>
    </motion.div>

    
  );
}
