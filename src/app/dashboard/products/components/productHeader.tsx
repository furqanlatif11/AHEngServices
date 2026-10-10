"use client";

import {
  Search,
  Grid,
  List,
  Plus,
  Package,
  Boxes,
  Tag,
} from "lucide-react";
import { DashboardPageHeader } from "../../components/common/DashboardPrimitives";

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
    <div className="space-y-5">
      <DashboardPageHeader
        title="Products"
        description="Manage your product catalog, stock levels, suppliers, and locations."
        actions={
          <button
            onClick={onAddProduct}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand/90"
          >
            <Plus className="h-4 w-4" />
            Add Product
          </button>
        }
      />

      <div className="rounded-2xl border border-line bg-surface p-4 shadow-sm">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-wrap gap-3">
            <div className="relative w-full sm:w-64">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                aria-label="Search products"
                className="h-10 w-full rounded-lg border border-line bg-surface pl-9 pr-3 text-sm text-text placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-brand/30"
              />
            </div>

            {categoryOptions.length > 0 && onCategoryChange && (
              <select
                value={categoryFilter}
                onChange={(e) => onCategoryChange(e.target.value)}
                aria-label="Filter by category"
                className="h-10 min-w-40 rounded-lg border border-line bg-surface px-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-brand/30"
              >
                <option value="">All categories</option>
                {categoryOptions.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            )}

            {supplierOptions.length > 0 && onSupplierChange && (
              <select
                value={supplierFilter}
                onChange={(e) => onSupplierChange(e.target.value)}
                aria-label="Filter by supplier"
                className="h-10 min-w-40 rounded-lg border border-line bg-surface px-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-brand/30"
              >
                <option value="">All suppliers</option>
                {supplierOptions.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            )}

            {locationOptions.length > 0 && onLocationChange && (
              <select
                value={locationFilter}
                onChange={(e) => onLocationChange(e.target.value)}
                aria-label="Filter by location"
                className="h-10 min-w-40 rounded-lg border border-line bg-surface px-3 text-sm text-text focus:outline-none focus:ring-2 focus:ring-brand/30"
              >
                <option value="">All locations</option>
                {locationOptions.map((l) => (
                  <option key={l} value={l}>{l}</option>
                ))}
              </select>
            )}
          </div>

          <div className="flex w-fit rounded-lg border border-line bg-canvas p-1">
            <button
              onClick={() => setViewMode("table")}
              aria-label="Show products as a table"
              aria-pressed={viewMode === "table"}
              className={`flex h-8 items-center justify-center rounded-md px-3 text-sm font-medium transition ${
                viewMode === "table"
                  ? "bg-surface text-text shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              <List className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              onClick={() => setViewMode("cards")}
              aria-label="Show products as cards"
              aria-pressed={viewMode === "cards"}
              className={`flex h-8 items-center justify-center rounded-md px-3 text-sm font-medium transition ${
                viewMode === "cards"
                  ? "bg-surface text-text shadow-sm"
                  : "text-muted hover:text-text"
              }`}
            >
              <Grid className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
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
    <div className="rounded-xl border border-line bg-surface p-4 shadow-sm sm:p-5">
      <div className="mb-3 flex items-center justify-between">
        <div className="rounded-lg bg-canvas p-2">
          {icon}
        </div>
      </div>

      <p className="text-2xl font-semibold tabular-nums text-text">{value}</p>
      <p className="mt-1 text-sm text-muted">{label}</p>
    </div>
  );
}
