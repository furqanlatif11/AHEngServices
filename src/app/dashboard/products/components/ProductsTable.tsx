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

interface ProductsTableProps {
  products: Product[]
  onView: (product: Product) => void
  onEdit: (product: Product) => void
  onDelete: (product: Product) => void
}

export default function ProductsTable({ products, onView, onEdit, onDelete }: ProductsTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-200">
          <tr>
            <th className="px-6 py-4 text-left text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Product Name
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Category
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Price
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Location
            </th>
            <th className="px-6 py-4 text-center text-sm font-semibold text-gray-700 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {products.map((p) => (
            <tr key={p.id} className="hover:bg-blue-50 transition-colors group">
              <td className="px-6 py-4">
                <div className="flex items-center">
                  <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">{p.name.charAt(0).toUpperCase()}</span>
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-semibold text-gray-900" title={p.name}>
                      {p.name}
                    </div>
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
              </td>
              <td className="px-6 py-4 text-center">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800">
                  {p.category || "Uncategorized"}
                </span>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-lg font-bold text-gray-900">PKR {p.price.toLocaleString()}</span>
              </td>
              <td className="px-6 py-4 text-center">
                <span className="text-sm text-gray-600">{p.location || "Not specified"}</span>
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-center gap-2">
                  <button
                    title="View Details"
                    className="p-2 text-blue-600 hover:bg-blue-100 rounded-lg transition-all hover:scale-110"
                    onClick={() => onView(p)}
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button
                    title="Edit Product"
                    className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all hover:scale-110"
                    onClick={() => onEdit(p)}
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    title="Delete Product"
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all hover:scale-110"
                    onClick={() => onDelete(p)}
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
  )
}
