"use client"

import { useState, useEffect } from "react"
import { X, Package, Save } from "lucide-react"
import { Product } from "@/types/products"



interface AddProductModalProps {
  onClose: () => void
  onSuccess: () => void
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
  const [addingCategory, setAddingCategory] = useState(false)
  const [suppliersState, setSuppliersState] = useState<string[]>(suppliers ? [...suppliers] : ["From Market","China","Stock"])
  const [addingSupplier, setAddingSupplier] = useState(false)
  const [locationsState, setLocationsState] = useState<string[]>(locations ? [...locations] : ["Office","Workshop"])
  const [addingLocation, setAddingLocation] = useState(false)

  // dropdown open states
  const [catOpen, setCatOpen] = useState(false)
  const [supOpen, setSupOpen] = useState(false)
  const [locOpen, setLocOpen] = useState(false)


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
        onSuccess()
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
              {addingCategory ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    placeholder="New category name"
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    onClick={() => {
                      const trimmed = formData.category.trim()
                      if (!trimmed) return
                      if (!categoriesState.includes(trimmed)) {
                        setCategoriesState((prev) => [...prev, trimmed].sort())
                      }
                      setAddingCategory(false)
                    }}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <button
                    type="button"
                    className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    onClick={() => setCatOpen((o) => !o)}
                  >
                    {formData.category || "Select category"}
                  </button>
                  {catOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                      {categoriesState.map((c) => (
                        <div
                          key={c}
                          className="px-3 py-2 hover:bg-gray-100"
                        >
                          <span
                            className="flex-1 cursor-pointer"
                            onClick={() => {
                              setFormData({ ...formData, category: c })
                              setCatOpen(false)
                            }}
                          >
                            {c}
                          </span>
                        </div>
                      ))}
                      <div
                        className="px-3 py-2 text-blue-600 cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          setAddingCategory(true)
                          setCatOpen(false)
                        }}
                      >
                        + Add new category
                      </div>
                    </div>
                  )}
                </div>
              )}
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
              {addingLocation ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    placeholder="New location"
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    onClick={() => {
                      const trimmed = formData.location.trim()
                      if (!trimmed) return
                      if (!locationsState.includes(trimmed)) {
                        setLocationsState((prev) => [...prev, trimmed].sort())
                      }
                      setAddingLocation(false)
                    }}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <button
                    type="button"
                    className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    onClick={() => setLocOpen((o) => !o)}
                  >
                    {formData.location || "Select location"}
                  </button>
                  {locOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                      <div
                        className="px-3 py-2 text-blue-600 cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          setAddingLocation(true)
                          setLocOpen(false)
                        }}
                      >
                        + Add custom location
                      </div>
                      {locationsState.map((l) => (
                        <div
                          key={l}
                          className="px-3 py-2 hover:bg-gray-100"
                        >
                          <span
                            className="flex-1 cursor-pointer"
                            onClick={() => {
                              setFormData({ ...formData, location: l })
                              setLocOpen(false)
                            }}
                          >
                            {l}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Supplier
              </label>
              {addingSupplier ? (
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    className="flex-1 px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    value={formData.supplier}
                    onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
                    placeholder="New supplier"
                  />
                  <button
                    type="button"
                    className="px-3 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    onClick={() => {
                      const trimmed = formData.supplier.trim()
                      if (!trimmed) return
                      if (!suppliersState.includes(trimmed)) {
                        setSuppliersState((prev) => [...prev, trimmed].sort())
                      }
                      setAddingSupplier(false)
                    }}
                  >
                    Add
                  </button>
                </div>
              ) : (
                <div className="relative">
                  <button
                    type="button"
                    className="w-full text-left px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-gray-900"
                    onClick={() => setSupOpen((o) => !o)}
                  >
                    {formData.supplier || "Select supplier"}
                  </button>
                  {supOpen && (
                    <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg">
                      <div
                        className="px-3 py-2 text-blue-600 cursor-pointer hover:bg-gray-100"
                        onClick={() => {
                          setAddingSupplier(true)
                          setSupOpen(false)
                        }}
                      >
                        + Add custom supplier
                      </div>
                      {suppliersState.map((s) => (
                        <div
                          key={s}
                          className="px-3 py-2 hover:bg-gray-100"
                        >
                          <span
                            className="flex-1 cursor-pointer"
                            onClick={() => {
                              setFormData({ ...formData, supplier: s })
                              setSupOpen(false)
                            }}
                          >
                            {s}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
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
