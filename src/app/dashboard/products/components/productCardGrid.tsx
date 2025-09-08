"use client"

import { Eye, Edit, Trash2 } from "lucide-react"

interface Product {
  id: string
  name: string
  category?: string | null
  price: number
  location?: string
  inStock: boolean
}

interface ProductsCardGridProps {
  products: Product[]
  onView: (p: Product) => void
  onEdit: (p: Product) => void
  onDelete: (p: Product) => void
}

export function ProductsCardGrid({ products, onView, onEdit, onDelete }: ProductsCardGridProps) {
  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map((p) => (
          <div
            key={p.id}
            className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center">
                  <span className="text-white font-bold text-lg">{p.name.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex gap-1">
                  <button
                    title="View Details"
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    onClick={() => onView(p)}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    title="Edit Product"
                    className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    onClick={() => onEdit(p)}
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    title="Delete Product"
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                    onClick={() => onDelete(p)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="font-semibold text-gray-900 mb-2 truncate" title={p.name}>
                {p.name}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Category:</span>
                  <span className="text-sm font-medium text-gray-700">{p.category || "Uncategorized"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-500">Location:</span>
                  <span className="text-sm font-medium text-gray-700">{p.location || "Not specified"}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-xl font-bold text-gray-900">PKR {p.price.toLocaleString()}</span>
                {p.inStock ? (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                    In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    Out of Stock
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
