// src/app/dashboard/delivery-challans/components/EditModal.tsx

import { useState, useEffect } from 'react'
import { X, Edit, Save, Plus, Trash2, Calendar, Truck, MapPin, User } from 'lucide-react'
import { DeliveryChallan, DeliveryChallanItem, Product, PurchaseOrder, EditItem } from '@/types/index'

interface EditModalProps {
  isOpen: boolean
  challan: DeliveryChallan | null
  onClose: () => void
  onSave: () => void
}

export default function EditModal({ isOpen, challan, onClose, onSave }: EditModalProps) {
  const [products, setProducts] = useState<Product[]>([])
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([])
  const [editItems, setEditItems] = useState<EditItem[]>([])
  const [editFormData, setEditFormData] = useState<Partial<DeliveryChallan>>({})
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [saving, setSaving] = useState(false)
  const [alertMessage, setAlertMessage] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  useEffect(() => {
    if (isOpen && challan) {
      fetchProducts()
      fetchPurchaseOrders()
      setEditFormData(challan)
      
      if (challan.items) {
        const initializedItems: EditItem[] = challan.items.map((item: DeliveryChallanItem) => ({
          ...item,
          description: item.description || item.product?.description || '',
          unit: item.unit || item.product?.unit || 'PCS'
        }))
        setEditItems(initializedItems)
      }
    }
    setAlertMessage(null)
  }, [isOpen, challan])

  const fetchProducts = async () => {
    try {
      setLoadingProducts(true)
      const response = await fetch('/api/products/create')
      if (response.ok) {
        const data = await response.json()
        setProducts(data.products || data)
      }
    } catch (error) {
      console.error('Error fetching products:', error)
    } finally {
      setLoadingProducts(false)
    }
  }

  const fetchPurchaseOrders = async () => {
    try {
      const response = await fetch('/api/purchase-orders')
      if (response.ok) {
        const data = await response.json()
        setPurchaseOrders(data.purchaseOrders || data)
      }
    } catch (error) {
      console.error('Error fetching purchase orders:', error)
    }
  }

  const handleAddItem = () => {
    const newItem: EditItem = {
      id: `temp-${Date.now()}`,
      productId: '',
      quantity: 1,
      unit: 'PCS',
      description: '',
      product: null,
      isNew: true
    }
    setEditItems([...editItems, newItem])
    setAlertMessage(null)
  }

  const handleRemoveItem = (index: number) => {
    if (confirm('Are you sure you want to remove this item?')) {
      setEditItems(editItems.filter((_, i) => i !== index))
      setAlertMessage(null)
    }
  }

  const handleItemChange = (index: number, field: keyof EditItem, value: string | number) => {
    const updatedItems = [...editItems]
    updatedItems[index] = { ...updatedItems[index], [field]: value }

    if (field === 'productId') {
      const selectedProduct = products.find(p => p.id === value)
      if (selectedProduct) {
        updatedItems[index].product = {
          id: selectedProduct.id,
          name: selectedProduct.name,
          productCode: selectedProduct.productCode,
          stockQuantity: selectedProduct.stockQuantity,
          unit: selectedProduct.unit,
          description: selectedProduct.description
        }
        updatedItems[index].description = selectedProduct.description || ''
        updatedItems[index].unit = selectedProduct.unit || 'PCS'
      }
    }

    setEditItems(updatedItems)
    setAlertMessage(null)
  }

  const handleSaveEdit = async () => {
    if (!challan) return

    setAlertMessage(null)

    if (editItems.length === 0) {
      setAlertMessage({ type: 'error', message: 'At least one item is required' })
      return
    }

    const invalidItem = editItems.find(item => !item.productId || item.quantity <= 0)
    if (invalidItem) {
      setAlertMessage({ type: 'error', message: 'Please fill in all required fields for all items' })
      return
    }

    try {
      setSaving(true)

      const totalQuantity = editItems.reduce((sum, item) => sum + (parseFloat(String(item.quantity)) || 0), 0)

      const updateData = {
        ...editFormData,
        totalQuantity,
        items: editItems.map(item => ({
          id: item.isNew ? undefined : item.id,
          productId: item.productId,
          quantity: parseFloat(String(item.quantity)),
          unit: item.unit,
          description: item.description
        }))
      }

      const response = await fetch(`/api/delivery-challan/${challan.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
      })

      if (response.ok) {
        setAlertMessage({ type: 'success', message: 'Delivery challan updated successfully!' })
        
        setTimeout(() => {
          onSave()
          onClose()
        }, 1500)
      } else {
        const error = await response.json()
        setAlertMessage({ 
          type: 'error', 
          message: error.error || error.details || 'Failed to update delivery challan' 
        })
      }
    } catch (error) {
      console.error('Error updating challan:', error)
      setAlertMessage({ 
        type: 'error', 
        message: 'Network error. Please check your connection and try again.' 
      })
    } finally {
      setSaving(false)
    }
  }

  if (!isOpen || !challan) return null

  const totalQuantity = editItems.reduce((sum, item) => sum + (parseFloat(String(item.quantity)) || 0), 0)

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={!saving ? onClose : undefined}></div>
        
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-6xl sm:w-full">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                  <Edit className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white">
                    Edit Delivery Challan
                  </h3>
                  <p className="text-blue-100 text-sm mt-1">
                    {editFormData.challanNumber}
                  </p>
                </div>
              </div>
              <button 
                onClick={onClose} 
                disabled={saving}
                className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <X className="h-6 w-6" />
              </button>
            </div>
          </div>

          {/* Alert Message */}
          {alertMessage && (
            <div className={`mx-6 mt-4 p-4 rounded-lg border-2 ${
              alertMessage.type === 'success' 
                ? 'bg-green-50 border-green-200 text-green-800' 
                : 'bg-red-50 border-red-200 text-red-800'
            }`}>
              <div className="flex items-center gap-2">
                {alertMessage.type === 'success' ? (
                  <svg className="h-5 w-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                ) : (
                  <svg className="h-5 w-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                )}
                <span className="font-medium">{alertMessage.message}</span>
              </div>
            </div>
          )}

          <div className="px-6 py-6">
            <div className="space-y-6 max-h-[65vh] overflow-y-auto pr-2">
              {/* Basic Information */}
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-xl border border-gray-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 bg-blue-100 rounded-lg">
                    <Calendar className="h-4 w-4 text-blue-600" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Basic Information</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Challan Number <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={editFormData.challanNumber || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, challanNumber: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="DC-001"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Challan Date
                    </label>
                    <input
                      type="date"
                      value={editFormData.challanDate ? editFormData.challanDate.split('T')[0] : ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, challanDate: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Status <span className="text-red-500">*</span>
                    </label>
                    <select
                      value={editFormData.status || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, status: e.target.value as DeliveryChallan['status'] }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="DRAFT">Draft</option>
                      <option value="PENDING">Pending</option>
                      <option value="CONFIRMED">Confirmed</option>
                      <option value="IN_TRANSIT">In Transit</option>
                      <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
                      <option value="DELIVERED">Delivered</option>
                      <option value="PARTIALLY_DELIVERED">Partially Delivered</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Purchase Order Reference
                    </label>
                    <select
                      value={editFormData.purchaseOrderId || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, purchaseOrderId: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">No PO Reference</option>
                      {purchaseOrders.map((po: PurchaseOrder) => (
                        <option key={po.id} value={po.id}>
                          {po.poNumber} - {new Date(po.poDate).toLocaleDateString()}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Reference Number
                    </label>
                    <input
                      type="text"
                      value={editFormData.referenceNumber || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, referenceNumber: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="Optional reference"
                    />
                  </div>
                </div>
              </div>

              {/* Delivery Information */}
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-200 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="p-1.5 bg-blue-500 rounded-lg">
                    <Truck className="h-4 w-4 text-white" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900">Delivery Information</h4>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Dispatch Method
                    </label>
                    <select
                      value={editFormData.dispatchMethod || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, dispatchMethod: e.target.value as DeliveryChallan['dispatchMethod'] }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="SELF">Self Delivery</option>
                      <option value="CARGO">Cargo Service</option>
                      <option value="DAEWOO">Daewoo Express</option>
                      <option value="TCS">TCS Courier</option>
                      <option value="CUSTOM_TRANSPORT">Custom Transport</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Delivery Date
                    </label>
                    <input
                      type="date"
                      value={editFormData.deliveryDate ? editFormData.deliveryDate.split('T')[0] : ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, deliveryDate: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Delivered By
                    </label>
                    <input
                      type="text"
                      value={editFormData.deliveredBy || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, deliveredBy: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="Delivery person name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      Received By
                    </label>
                    <input
                      type="text"
                      value={editFormData.receivedBy || ''}
                      onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, receivedBy: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                      placeholder="Receiver name"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-1.5">
                    <div className="flex items-center gap-1.5">
                      <MapPin className="h-4 w-4 text-gray-500" />
                      Delivery Address
                    </div>
                  </label>
                  <textarea
                    value={editFormData.deliveryAddress || ''}
                    onChange={(e) => setEditFormData((prev: Partial<DeliveryChallan>) => ({ ...prev, deliveryAddress: e.target.value }))}
                    disabled={saving}
                    rows={2}
                    className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white transition-all resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                    placeholder="Complete delivery address..."
                  />
                </div>
              </div>

              {/* Items Section */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-5 rounded-xl border border-green-200 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <div className="p-1.5 bg-green-500 rounded-lg">
                      <Truck className="h-4 w-4 text-white" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Items to Deliver</h4>
                  </div>
                  <button
                    onClick={handleAddItem}
                    disabled={saving || loadingProducts}
                    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all shadow-md hover:shadow-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Plus className="h-4 w-4" />
                    Add Item
                  </button>
                </div>

                {loadingProducts ? (
                  <div className="flex justify-center py-8 bg-white rounded-lg">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                    <span className="ml-3 text-gray-600">Loading products...</span>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {editItems.map((item: EditItem, index: number) => (
                      <div key={item.id} className="bg-white p-4 rounded-lg border-2 border-gray-200 hover:border-green-300 transition-all shadow-sm">
                        <div className="flex items-start justify-between mb-3">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                              <span className="text-sm font-bold text-green-700">{index + 1}</span>
                            </div>
                            <span className="text-sm font-medium text-gray-600">Item #{index + 1}</span>
                          </div>
                          <button
                            onClick={() => handleRemoveItem(index)}
                            disabled={saving}
                            className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            title="Remove Item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          {/* Product Selection */}
                          <div className="md:col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Product <span className="text-red-500">*</span>
                            </label>
                            <select
                              value={item.productId}
                              onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                              disabled={saving}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                              required
                            >
                              <option value="">Select a product...</option>
                              {products.map((product: Product) => (
                                <option key={product.id} value={product.id}>
                                  {product.name} {product.productCode ? `(${product.productCode})` : ''}
                                </option>
                              ))}
                            </select>
                          </div>

                          {/* Quantity */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Quantity <span className="text-red-500">*</span>
                            </label>
                            <input
                              type="number"
                              value={item.quantity}
                              onChange={(e) => handleItemChange(index, 'quantity', e.target.value)}
                              disabled={saving}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                              min="0.01"
                              step="0.01"
                              placeholder="0"
                              required
                            />
                          </div>

                          {/* Unit */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Unit
                            </label>
                            <select
                              value={item.unit}
                              onChange={(e) => handleItemChange(index, 'unit', e.target.value)}
                              disabled={saving}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                            >
                              <option value="PCS">PCS</option>
                              <option value="KG">KG</option>
                              <option value="LTR">LTR</option>
                              <option value="MTR">MTR</option>
                              <option value="BOX">BOX</option>
                              <option value="PACK">PACK</option>
                              <option value="CARTON">CARTON</option>
                              <option value="DOZEN">DOZEN</option>
                            </select>
                          </div>

                          {/* Stock Info */}
                          <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Available Stock
                            </label>
                            <div className="w-full px-3 py-2.5 border border-gray-200 rounded-lg bg-gray-50 text-gray-600">
                              {item.product ? (
                                <span className="font-medium">{item.product.stockQuantity || 0} {item.product.unit || 'units'}</span>
                              ) : (
                                <span className="text-gray-400">Select product</span>
                              )}
                            </div>
                          </div>

                          {/* Description */}
                          <div className="md:col-span-3">
                            <label className="block text-sm font-medium text-gray-700 mb-1.5">
                              Description / Notes
                            </label>
                            <textarea
                              value={item.description || ''}
                              onChange={(e) => handleItemChange(index, 'description', e.target.value)}
                              disabled={saving}
                              rows={2}
                              className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent transition-all resize-none disabled:bg-gray-100 disabled:cursor-not-allowed"
                              placeholder="Add any specific notes or details about this item..."
                            />
                          </div>
                        </div>
                      </div>
                    ))}

                    {editItems.length === 0 && (
                      <div className="text-center py-12 bg-white rounded-lg border-2 border-dashed border-gray-300">
                        <Truck className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                        <h3 className="text-sm font-medium text-gray-900 mb-1">No items added</h3>
                        <p className="text-sm text-gray-500">Click &quot;Add Item&quot; to start adding products</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Summary Bar */}
                {editItems.length > 0 && (
                  <div className="mt-4 p-4 bg-white rounded-lg border-2 border-green-200">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-6">
                        <div>
                          <span className="text-sm text-gray-600">Total Items</span>
                          <p className="text-2xl font-bold text-gray-900">{editItems.length}</p>
                        </div>
                        <div className="h-12 w-px bg-gray-300"></div>
                        <div>
                          <span className="text-sm text-gray-600">Total Quantity</span>
                          <p className="text-2xl font-bold text-green-600">{totalQuantity.toFixed(2)}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <User className="h-4 w-4" />
                        <span>To: {editFormData.clientName}</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
            <div className="flex justify-between items-center">
              <p className="text-sm text-gray-600">
                {saving ? (
                  <span className="flex items-center gap-2 text-blue-600">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-blue-600 border-t-transparent"></div>
                    <span className="font-medium">Updating delivery challan...</span>
                  </span>
                ) : (
                  <>
                    <span className="font-medium">Note:</span> All changes will be saved to the database
                  </>
                )}
              </p>
              <div className="flex gap-3">
                <button
                  onClick={onClose}
                  disabled={saving}
                  className="px-5 py-2.5 bg-white border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-all font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSaveEdit}
                  disabled={saving || editItems.length === 0 || loadingProducts}
                  className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-medium shadow-md hover:shadow-lg min-w-[140px] justify-center"
                >
                  {saving ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                      <span>Updating...</span>
                    </>
                  ) : (
                    <>
                      <Save className="h-4 w-4" />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}