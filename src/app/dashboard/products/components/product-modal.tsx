"use client"

import { useState, useEffect } from "react"
import { X, Package, Save } from "lucide-react"
import { Product } from "@/types/products"



interface AddProductModalProps {
  onClose: () => void
  onSuccess?: () => void
  product?: Product
  // list of existing categories derived from current products
  categories?: string[]
  suppliers?: string[]
  locations?: string[]
}

export default function AddProductModal({ onClose, onSuccess, product, categories, suppliers, locations }: AddProductModalProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    price: "",
    description: "",
    supplier: "",
    location: "",
    condition: "",
    inStock: true,
  })
  const [isLoading, setIsLoading] = useState(false)
  const [categoriesState, setCategoriesState] = useState<string[]>(categories ? [...categories] : [])
  const [suppliersState, setSuppliersState] = useState<string[]>(suppliers ? [...suppliers] : ["From Market","China","Stock"])
  const [locationsState, setLocationsState] = useState<string[]>(locations ? [...locations] : ["Office","Workshop"])

  // dropdown open states
  const [catOpen, setCatOpen] = useState(false)
  const [supOpen, setSupOpen] = useState(false)
  const [locOpen, setLocOpen] = useState(false)
  
  // search queries for each dropdown
  const [catSearch, setCatSearch] = useState("")
  const [supSearch, setSupSearch] = useState("")
  const [locSearch, setLocSearch] = useState("")


  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category || "",
        price: product.price.toString(),
        description: product.description || "",
        supplier: product.supplier || "",
        location: product.location || "",
        condition: product.condition || "",
        inStock: product.inStock,
      })
    }
  }, [product])

  // keep categories list updated when prop changes
  useEffect(() => {
    if (categories) setCategoriesState(categories)
  }, [categories])

  useEffect(() => {
    if (suppliers) setSuppliersState(suppliers)
  }, [suppliers])

  useEffect(() => {
    if (locations) setLocationsState(locations)
  }, [locations])

  // filter functions for each dropdown
  const filteredCategories = categoriesState.filter((c) =>
    c.toLowerCase().includes(catSearch.toLowerCase())
  )
  const filteredSuppliers = suppliersState.filter((s) =>
    s.toLowerCase().includes(supSearch.toLowerCase())
  )
  const filteredLocations = locationsState.filter((l) =>
    l.toLowerCase().includes(locSearch.toLowerCase())
  )

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const url = product ? `/api/products/${product.id}` : "/api/products/create"
      const method = product ? "PUT" : "POST"

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          price: Number.parseFloat(formData.price),
        }),
      })

      if (res.ok) {
        onSuccess?.()
        onClose()
      } else {
        alert("Failed to save product")
      }
    } catch (err) {
      console.error(err)
      alert("Error saving product")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center p-6 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-gray-200 bg-gray-50 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Package className="h-5 w-5 text-blue-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900">
              {product ? "Edit Product" : "Add New Product"}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-md hover:bg-gray-100 transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex-1 overflow-y-auto px-8 py-6 space-y-8"
        >
          {/* Product Info Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <FormField
              label="Product Name *"
              required
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter product name"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Category
              </label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  onClick={() => {
                    setCatOpen((o) => !o)
                    setCatSearch("")
                  }}
                >
                  {formData.category || "Select category"}
                </button>
                {catOpen && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                    <input
                      type="text"
                      placeholder="Search categories..."
                      value={catSearch}
                      onChange={(e) => setCatSearch(e.target.value)}
                      className="w-full px-3 py-2 border-b border-gray-300 rounded-t-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      autoFocus
                    />
                    <div className="max-h-96 overflow-y-auto">
                      {filteredCategories.length > 0 ? (
                        filteredCategories.map((c) => (
                          <div
                            key={c}
                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setFormData({ ...formData, category: c })
                              setCatOpen(false)
                              setCatSearch("")
                            }}
                          >
                            {c}
                          </div>
                        ))
                      ) : catSearch.trim() ? (
                        <div className="px-3 py-2 text-gray-500">No results</div>
                      ) : null}
                      {catSearch.trim() && !categoriesState.includes(catSearch.trim()) && (
                        <div
                          className="px-3 py-2 text-blue-600 cursor-pointer hover:bg-gray-100 border-t border-gray-200"
                          onClick={() => {
                            const trimmed = catSearch.trim()
                            setCategoriesState((prev) => [...prev, trimmed].sort())
                            setFormData({ ...formData, category: trimmed })
                            setCatOpen(false)
                            setCatSearch("")
                          }}
                        >
                          + Add &quot;{catSearch}&quot; as new category
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <FormField
              label="Price (PKR) *"
              type="number"
              required
              value={formData.price}
              onChange={(e) => setFormData({ ...formData, price: e.target.value })}
              placeholder="0.00"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  onClick={() => {
                    setLocOpen((o) => !o)
                    setLocSearch("")
                  }}
                >
                  {formData.location || "Select location"}
                </button>
                {locOpen && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                    <input
                      type="text"
                      placeholder="Search locations..."
                      value={locSearch}
                      onChange={(e) => setLocSearch(e.target.value)}
                      className="w-full px-3 py-2 border-b border-gray-300 rounded-t-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      autoFocus
                    />
                    <div className="max-h-96 overflow-y-auto">
                      {filteredLocations.length > 0 ? (
                        filteredLocations.map((l) => (
                          <div
                            key={l}
                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setFormData({ ...formData, location: l })
                              setLocOpen(false)
                              setLocSearch("")
                            }}
                          >
                            {l}
                          </div>
                        ))
                      ) : locSearch.trim() ? (
                        <div className="px-3 py-2 text-gray-500">No results</div>
                      ) : null}
                      {locSearch.trim() && !locationsState.includes(locSearch.trim()) && (
                        <div
                          className="px-3 py-2 text-blue-600 cursor-pointer hover:bg-gray-100 border-t border-gray-200"
                          onClick={() => {
                            const trimmed = locSearch.trim()
                            setLocationsState((prev) => [...prev, trimmed].sort())
                            setFormData({ ...formData, location: trimmed })
                            setLocOpen(false)
                            setLocSearch("")
                          }}
                        >
                          + Add &quot;{locSearch}&quot; as new location
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supplier
              </label>
              <div className="relative">
                <button
                  type="button"
                  className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                  onClick={() => {
                    setSupOpen((o) => !o)
                    setSupSearch("")
                  }}
                >
                  {formData.supplier || "Select supplier"}
                </button>
                {supOpen && (
                  <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                    <input
                      type="text"
                      placeholder="Search suppliers..."
                      value={supSearch}
                      onChange={(e) => setSupSearch(e.target.value)}
                      className="w-full px-3 py-2 border-b border-gray-300 rounded-t-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                      autoFocus
                    />
                    <div className="max-h-48 overflow-y-auto">
                      {filteredSuppliers.length > 0 ? (
                        filteredSuppliers.map((s) => (
                          <div
                            key={s}
                            className="px-3 py-2 hover:bg-gray-100 cursor-pointer"
                            onClick={() => {
                              setFormData({ ...formData, supplier: s })
                              setSupOpen(false)
                              setSupSearch("")
                            }}
                          >
                            {s}
                          </div>
                        ))
                      ) : supSearch.trim() ? (
                        <div className="px-3 py-2 text-gray-500">No results</div>
                      ) : null}
                      {supSearch.trim() && !suppliersState.includes(supSearch.trim()) && (
                        <div
                          className="px-3 py-2 text-blue-600 cursor-pointer hover:bg-gray-100 border-t border-gray-200"
                          onClick={() => {
                            const trimmed = supSearch.trim()
                            setSuppliersState((prev) => [...prev, trimmed].sort())
                            setFormData({ ...formData, supplier: trimmed })
                            setSupOpen(false)
                            setSupSearch("")
                          }}
                        >
                          + Add &quot;{supSearch}&quot; as new supplier
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Condition
              </label>
              <select
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
              >
                <option value="">Select condition</option>
                <option value="New">New</option>
                <option value="Used">Used</option>
                <option value="Refurbished">Refurbished</option>
              </select>
            </div>
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows={4}
              placeholder="Product description..."
              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900 resize-none"
            />
          </div>

          {/* Stock Checkbox */}
          <div className="flex items-center gap-3">
            <input
              type="checkbox"
              id="inStock"
              checked={formData.inStock}
              onChange={(e) => setFormData({ ...formData, inStock: e.target.checked })}
              className="w-5 h-5 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="inStock" className="text-sm font-medium text-gray-700">
              Product is in stock
            </label>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 pt-6 border-t border-gray-200">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="px-6 py-2.5 flex items-center justify-center gap-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-all disabled:opacity-50"
            >
              {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <>
                  <Save className="h-5 w-5" />
                  {product ? "Update Product" : "Add Product"}
                </>
              )}
            </button>
          </div>
        </form>

      </div>
    </div>
  )
}

function FormField({
  label,
  type = "text",
  value,
  required,
  onChange,
  placeholder,
}: {
  label: string
  type?: string
  value: string
  required?: boolean
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void
  placeholder?: string
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      <input
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
      />
    </div>
  )
}
