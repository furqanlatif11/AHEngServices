"use client";

import { motion } from "framer-motion";
import {
  Search,
  Grid,
  List,
  Plus,
  Package,
  Boxes,
  Tag,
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
    <div className="space-y-10 mb-10">

      {/* ================= HERO HEADER ================= */}
      {/* ================= HERO HEADER ================= */}
<div className="relative overflow-hidden rounded-3xl border border-gray-200 bg-gradient-to-br from-white to-gray-50 p-8 lg:p-10">
  
  <div className="flex flex-col lg:flex-row justify-between lg:items-center gap-8">
    
    <div>
      <h1 className="text-4xl font-semibold tracking-tight text-gray-900">
        Product Inventory
      </h1>

      <p className="text-gray-500 mt-3 max-w-2xl leading-relaxed">
        Centralized control of your product catalog, stock levels, supplier 
        distribution, and warehouse availability.
      </p>

      <div className="mt-6 flex items-center gap-6 text-sm text-gray-500">
        <span>{products.length} total products</span>
        <span className="h-1 w-1 bg-gray-400 rounded-full" />
        <span>{products.filter(p => p.inStock).length} in stock</span>
      </div>
    </div>

    <button
      onClick={onAddProduct}
      className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700
      text-white px-6 py-3 rounded-2xl font-medium shadow-md transition"
    >
      <Plus className="h-4 w-4" />
      Add Product
    </button>

  </div>
</div>


      {/* ================= FILTER BAR ================= */}
      <div className="bg-white border border-gray-200 rounded-2xl p-4 shadow-sm">
        <div className="flex flex-col lg:flex-row gap-4 lg:items-center justify-between">

          {/* LEFT SIDE CONTROLS */}
          <div className="flex flex-wrap gap-3">

            {/* Search */}
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2.5 w-72 rounded-full bg-gray-50 
                border border-gray-200 text-sm focus:outline-none 
                focus:ring-2 focus:ring-blue-500"
              />
            </div>

            {/* Category Filter */}
            {categoryOptions.length > 0 && onCategoryChange && (
              <select
                value={categoryFilter}
                onChange={(e) => onCategoryChange(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 
                text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">All categories</option>
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            )}

            {/* Supplier Filter */}
            {supplierOptions.length > 0 && onSupplierChange && (
              <select
                value={supplierFilter}
                onChange={(e) => onSupplierChange(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 
                text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">All suppliers</option>
                {supplierOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            )}

            {/* Location Filter */}
            {locationOptions.length > 0 && onLocationChange && (
              <select
                value={locationFilter}
                onChange={(e) => onLocationChange(e.target.value)}
                className="px-4 py-2.5 rounded-full bg-gray-50 border border-gray-200 
                text-sm focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">All locations</option>
                {locationOptions.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            )}
          </div>

          {/* RIGHT SIDE VIEW TOGGLE */}
          <div className="bg-gray-100 p-1 rounded-full flex">
            <button
              onClick={() => setViewMode("table")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                viewMode === "table"
                  ? "bg-white shadow text-gray-900"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("cards")}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                viewMode === "cards"
                  ? "bg-white shadow text-gray-900"
                  : "text-gray-500 hover:text-gray-800"
              }`}
            >
              <Grid className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* ================= STATS ================= */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <PremiumStat
          label="Total Products"
          value={totalProducts}
          icon={<Package className="h-4 w-4" />}
        />
        <PremiumStat
          label="In Stock"
          value={inStock}
          icon={<Boxes className="h-4 w-4 text-green-600" />}
        />
        <PremiumStat
          label="Out of Stock"
          value={outOfStock}
          icon={<Boxes className="h-4 w-4 text-red-600" />}
        />
        <PremiumStat
          label="Categories"
          value={categoryCount}
          icon={<Tag className="h-4 w-4" />}
        />
      </div>
    </div>
  );
}

/* ================= PREMIUM STAT CARD ================= */

function PremiumStat({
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
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm hover:shadow-md transition"
    >
      <div className="flex items-center justify-between mb-4">
        <div className="p-2 rounded-lg bg-gray-100">
          {icon}
        </div>
      </div>

      <p className="text-2xl font-semibold text-gray-900">{value}</p>
      <p className="text-sm text-gray-500 mt-1">{label}</p>
    </motion.div>
  );
}
