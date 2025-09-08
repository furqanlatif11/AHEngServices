"use client"

import { Search, Grid, List, Plus, Package, Tag, Boxes } from "lucide-react"

interface Product {
  id: string
  name: string
  category?: string | null
  price: number
  location?: string
  inStock: boolean
}

interface ProductsHeaderProps {
  searchQuery: string
  onSearchChange: (value: string) => void
  viewMode: "table" | "cards"
  setViewMode: (mode: "table" | "cards") => void
  onAddProduct: () => void
  products: Product[] // 🔹 products passed in here
}

export default function ProductsHeader({
  searchQuery,
  onSearchChange,
  viewMode,
  setViewMode,
  onAddProduct,
  products,
}: ProductsHeaderProps) {
  // 🔹 Live stats
  const totalProducts = products.length
  const inStock = products.filter((p) => p.inStock).length
  const outOfStock = totalProducts - inStock
  const categories = new Set(products.map((p) => p.category || "Uncategorized")).size

  return (
    <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl mb-8 overflow-hidden">
      <div className="p-6 md:p-8">
        {/* Top Section */}
        <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
          {/* Title */}
          <div className="flex items-center gap-4">
            <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
              <Package className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Products</h1>
              <p className="text-blue-100">Manage your product inventory</p>
            </div>
          </div>

          {/* Search + Controls */}
          <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
            {/* Search */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-black" />
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-10 pr-4 py-3 rounded-md border-0 bg-white/95 backdrop-blur-sm text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-white/50 focus:outline-none w-full sm:w-80 shadow-lg"
              />
            </div>

            {/* View Toggle */}
            <div className="flex bg-white/20 rounded-md p-1 backdrop-blur-sm">
              <button
                onClick={() => setViewMode("table")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "table" ? "bg-white text-blue-600 shadow-md" : "text-white hover:bg-white/20"
                }`}
                title="Table View"
              >
                <List className="h-5 w-5" />
              </button>
              <button
                onClick={() => setViewMode("cards")}
                className={`p-2 rounded-md transition-all ${
                  viewMode === "cards" ? "bg-white text-blue-600 shadow-md" : "text-white hover:bg-white/20"
                }`}
                title="Card View"
              >
                <Grid className="h-5 w-5" />
              </button>
            </div>

            {/* Add Product */}
            <button
              onClick={onAddProduct}
              className="flex items-center gap-2 bg-white hover:bg-gray-50 text-blue-600 px-6 py-3 rounded-md font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              <Plus className="h-5 w-5" /> Add Product
            </button>
          </div>
        </div>

        {/* 🔹 Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
          <StatCard icon={<Package className="h-6 w-6" />} label="Total Products" value={totalProducts} />
          <StatCard icon={<Boxes className="h-6 w-6" />} label="In Stock" value={inStock} />
          <StatCard icon={<Boxes className="h-6 w-6" />} label="Out of Stock" value={outOfStock} />
          <StatCard icon={<Tag className="h-6 w-6" />} label="Categories" value={categories} />
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="bg-white/10 rounded-xl p-4 flex items-center gap-4 shadow-lg">
      <div className="p-3 bg-white/20 rounded-lg text-white">{icon}</div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-blue-100 text-sm">{label}</p>
      </div>
    </div>
  )
}
