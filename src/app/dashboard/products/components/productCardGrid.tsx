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
            className="rounded-xl border border-line bg-surface transition-shadow hover:shadow-md"
          >
            <div className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-brand-soft">
                  <span className="text-lg font-semibold text-brand">{p.name.charAt(0).toUpperCase()}</span>
                </div>
                <div className="flex gap-1">
                  <button
                    title="View Details"
                    aria-label={`View ${p.name}`}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-brand-soft hover:text-brand"
                    onClick={() => onView(p)}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    title="Edit Product"
                    aria-label={`Edit ${p.name}`}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-brand-soft hover:text-brand"
                    onClick={() => onEdit(p)}
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    title="Delete Product"
                    aria-label={`Delete ${p.name}`}
                    className="rounded-lg p-2 text-muted transition-colors hover:bg-rose-50 hover:text-rose-600"
                    onClick={() => onDelete(p)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <h3 className="mb-2 truncate font-semibold text-text" title={p.name}>
                {p.name}
              </h3>

              <div className="space-y-2 mb-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Category:</span>
                  <span className="text-right text-sm font-medium text-text">{p.category || "Uncategorized"}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted">Location:</span>
                  <span className="text-right text-sm font-medium text-text">{p.location || "Not specified"}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <span className="text-lg font-semibold text-text">PKR {p.price.toLocaleString()}</span>
                {p.inStock ? (
                  <span className="inline-flex items-center rounded-full bg-success-soft px-2.5 py-1 text-xs font-medium text-success">
                    In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-rose-50 px-2.5 py-1 text-xs font-medium text-rose-700">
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
