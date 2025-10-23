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
  Layers,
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
  viewMode: "table" | "cards";
  setViewMode: (mode: "table" | "cards") => void;
  onAddProduct: () => void;
  products: Product[];
}

export default function ProductsHeader({
  searchQuery,
  onSearchChange,
  viewMode,
  setViewMode,
  onAddProduct,
  products,
}: ProductsHeaderProps) {
  const totalProducts = products.length;
  const inStock = products.filter((p) => p.inStock).length;
  const outOfStock = totalProducts - inStock;
  const categories = new Set(products.map((p) => p.category || "Uncategorized")).size;

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="relative bg-gradient-to-br from-blue-600/90 to-indigo-700/90 backdrop-blur-xl rounded-2xl shadow-2xl overflow-hidden border border-white/10"
    >
      {/* Header Overlay */}
      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />

      <div className="relative p-6 md:p-8 space-y-8">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          {/* Left: Title */}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/15 rounded-2xl">
              <Package className="h-7 w-7 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
                Product Inventory
              </h1>
              <p className="text-blue-100/90 text-sm">
                Track, manage, and control your stock efficiently.
              </p>
            </div>
          </div>

          {/* Right: Controls */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* Search */}
            <div className="relative flex-1 sm:flex-none">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-500" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-2.5 rounded-lg border border-white/20 bg-white/90 text-gray-700 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 focus:outline-none w-full sm:w-72"
              />
            </div>

            {/* View Toggle */}
            <div className="flex bg-white/10 rounded-lg p-1 backdrop-blur-sm">
              <button
                onClick={() => setViewMode("table")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "table"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-white hover:bg-white/10"
                }`}
                title="Table View"
              >
                <List className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode("cards")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "cards"
                    ? "bg-white text-blue-600 shadow-sm"
                    : "text-white hover:bg-white/10"
                }`}
                title="Card View"
              >
                <Grid className="h-5 w-5" />
              </button>
            </div>

            {/* Add Button */}
            <button
              onClick={onAddProduct}
              className="flex items-center gap-2 bg-blue-500 hover:bg-blue-400 text-white px-5 py-2.5 rounded-lg font-medium shadow-md hover:shadow-lg transition-all"
            >
              <Plus className="h-5 w-5" /> Add Product
            </button>
          </div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <StatCard
            icon={<Package className="h-5 w-5" />}
            label="Total Products"
            value={totalProducts}
            color="from-indigo-500 to-blue-500"
          />
          <StatCard
            icon={<Boxes className="h-5 w-5" />}
            label="In Stock"
            value={inStock}
            color="from-green-500 to-emerald-500"
          />
          <StatCard
            icon={<Boxes className="h-5 w-5" />}
            label="Out of Stock"
            value={outOfStock}
            color="from-red-500 to-rose-500"
          />
          <StatCard
            icon={<Tag className="h-5 w-5" />}
            label="Categories"
            value={categories}
            color="from-yellow-500 to-orange-500"
          />
        </motion.div>
      </div>
    </motion.div>
  );
}

function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 200 }}
      className="flex items-center gap-4 bg-white/10 border border-white/10 backdrop-blur-lg rounded-xl p-4 shadow-lg"
    >
      <div
        className={`p-3 rounded-lg bg-gradient-to-br ${color} text-white shadow-md`}
      >
        {icon}
      </div>
      <div>
        <p className="text-xl font-bold text-white">{value}</p>
        <p className="text-sm text-blue-100/80">{label}</p>
      </div>
    </motion.div>
  );
}
