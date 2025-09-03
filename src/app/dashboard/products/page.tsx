"use client"

import { useState, useEffect } from "react"
import { Plus, Edit, Trash2, Eye, Search, Grid, List, Package } from "lucide-react"
import AddProductModal from "./components/product-modal"
import ViewProductModal from "./components/view-product-modal"
import DeleteProductModal from "./components/delete-product-modal"

interface Product {
  id: string
  name: string
  category?: string | null
  price: number
  description?: string
  supplier?: string
  location?: string
  condition?: string
  inStock: boolean
}

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState<Product | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null)
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null)
  const [viewMode, setViewMode] = useState<"table" | "cards">("table")

  // Fetch products
  const fetchProducts = async () => {
    setIsLoading(true)
    try {
      const res = await fetch("/api/products/create")
      const data = await res.json()
      setProducts(data)
    } catch (err) {
      console.error("Failed to fetch products:", err)
    }
    setIsLoading(false)
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!deletingProduct) return
    try {
      const res = await fetch(`/api/products/${deletingProduct.id}`, {
        method: "DELETE",
      })
      if (res.ok) {
        setProducts((prev) => prev.filter((p) => p.id !== deletingProduct.id))
      } else {
        alert("Failed to delete product")
      }
    } catch (err) {
      console.error(err)
      alert("Error deleting product")
    } finally {
      setDeletingProduct(null)
    }
  }

  // Filter products based on search query
  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false),
  )

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-2xl shadow-xl mb-8 overflow-hidden">
          <div className="p-6 md:p-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-white/20 rounded-xl backdrop-blur-sm">
                  <Package className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Products</h1>
                  <p className="text-blue-100">Manage your product inventory</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-3 rounded-xl border-0 bg-white/95 backdrop-blur-sm text-gray-700 placeholder-gray-500 focus:ring-2 focus:ring-white/50 focus:outline-none w-full sm:w-80 shadow-lg"
                  />
                </div>

                <div className="flex bg-white/20 rounded-xl p-1 backdrop-blur-sm">
                  <button
                    onClick={() => setViewMode("table")}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === "table" ? "bg-white text-blue-600 shadow-md" : "text-white hover:bg-white/20"
                    }`}
                    title="Table View"
                  >
                    <List className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode("cards")}
                    className={`p-2 rounded-lg transition-all ${
                      viewMode === "cards" ? "bg-white text-blue-600 shadow-md" : "text-white hover:bg-white/20"
                    }`}
                    title="Card View"
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                </div>

                <button
                  onClick={() => {
                    setEditingProduct(null)
                    setIsModalOpen(true)
                  }}
                  className="flex items-center gap-2 bg-white hover:bg-gray-50 text-blue-600 px-6 py-3 rounded-xl font-semibold transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                >
                  <Plus className="h-5 w-5" /> Add Product
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-blue-200 rounded-full animate-spin"></div>
                <div className="w-16 h-16 border-4 border-t-blue-600 rounded-full animate-spin absolute top-0"></div>
              </div>
              <p className="text-gray-500 mt-4 font-medium">Loading products...</p>
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="p-4 bg-gray-100 rounded-full mb-4">
                <Package className="h-12 w-12 text-gray-400" />
              </div>
              <h3 className="text-xl font-semibold text-gray-700 mb-2">
                {searchQuery ? "No products found" : "No products yet"}
              </h3>
              <p className="text-gray-500 mb-6 text-center max-w-md">
                {searchQuery
                  ? `No products match "${searchQuery}". Try adjusting your search.`
                  : "Get started by adding your first product to the inventory."}
              </p>
              {!searchQuery && (
                <button
                  onClick={() => {
                    setEditingProduct(null)
                    setIsModalOpen(true)
                  }}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all"
                >
                  <Plus className="h-5 w-5" /> Add Your First Product
                </button>
              )}
            </div>
          ) : viewMode === "table" ? (
            /* Enhanced table design with better styling */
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
                  {filteredProducts.map((p, idx) => (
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
                            onClick={() => setViewingProduct(p)}
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            title="Edit Product"
                            className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all hover:scale-110"
                            onClick={() => {
                              setEditingProduct(p)
                              setIsModalOpen(true)
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            title="Delete Product"
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all hover:scale-110"
                            onClick={() => setDeletingProduct(p)}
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
          ) : (
            /* Added card view layout for better mobile experience */
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((p) => (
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
                            onClick={() => setViewingProduct(p)}
                          >
                            <Eye className="h-4 w-4" />
                          </button>
                          <button
                            title="Edit Product"
                            className="p-2 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                            onClick={() => {
                              setEditingProduct(p)
                              setIsModalOpen(true)
                            }}
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            title="Delete Product"
                            className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                            onClick={() => setDeletingProduct(p)}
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
          )}
        </div>

        {!isLoading && filteredProducts.length > 0 && (
          <div className="mt-6 text-center">
            <p className="text-gray-600">
              Showing <span className="font-semibold text-gray-900">{filteredProducts.length}</span> of{" "}
              <span className="font-semibold text-gray-900">{products.length}</span> products
              {searchQuery && (
                <span>
                  {" "}
                  matching "<span className="font-semibold text-blue-600">{searchQuery}</span>"
                </span>
              )}
            </p>
          </div>
        )}
      </div>

      {/* Add/Edit Product Modal */}
      {isModalOpen && (
        <AddProductModal
          onClose={() => setIsModalOpen(false)}
          onSuccess={fetchProducts}
          product={editingProduct || undefined}
        />
      )}

      {/* View Product Modal */}
      {viewingProduct && <ViewProductModal product={viewingProduct} onClose={() => setViewingProduct(null)} />}

      {/* Delete Product Modal */}
      {deletingProduct && (
        <DeleteProductModal
          productName={deletingProduct.name}
          onConfirm={handleDeleteConfirm}
          onClose={() => setDeletingProduct(null)}
        />
      )}
    </div>
  )
}
