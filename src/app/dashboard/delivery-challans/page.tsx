'use client'

import { useState, useEffect } from 'react'
import { Plus, Search, Filter, Eye, Edit, Trash2, Truck, Calendar, User, X, Save, MapPin } from 'lucide-react'
import Link from 'next/link'

interface DeliveryChallanItem {
  id: string
  productId: string
  quantity: number
  unit: string
  unitPrice: number
  totalPrice: number
  description?: string
  product: {
    id: string
    name: string
    productCode?: string
    stockQuantity: number
  }
}

interface DeliveryChallan {
  id: string
  challanNumber: string
  challanDate: string
  orderDate?: string
  orderNumber?: string
  referenceNumber?: string
  clientId: string
  clientName: string
  clientContact?: string
  clientAddress?: string
  deliveryAddress: string
  deliveryDate?: string
  deliveryTime?: string
  deliveredBy?: string
  receivedBy?: string
  totalQuantity: number
  status: 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'PARTIALLY_DELIVERED'
  dispatchMethod: 'SELF' | 'CARGO' | 'DAEWOO' | 'TCS' | 'CUSTOM_TRANSPORT'
  dispatchDate?: string
  purchaseOrder?: {
    id: string
    poNumber: string
    poDate: string
  }
  items: DeliveryChallanItem[]
  createdAt: string
  client: {
    id: string
    clientName: string
    phone?: string
    city?: string
  }
}

const statusColors = {
  DRAFT: 'bg-gray-100 text-gray-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  IN_TRANSIT: 'bg-purple-100 text-purple-800',
  OUT_FOR_DELIVERY: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-green-100 text-green-800',
  PARTIALLY_DELIVERED: 'bg-orange-100 text-orange-800'
}

const dispatchMethodLabels = {
  SELF: 'Self Delivery',
  CARGO: 'Cargo Service',
  DAEWOO: 'Daewoo Express',
  TCS: 'TCS Courier',
  CUSTOM_TRANSPORT: 'Custom Transport'
}

export default function DeliveryChallansPage() {
  const [challans, setChallans] = useState<DeliveryChallan[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  
  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedChallan, setSelectedChallan] = useState<DeliveryChallan | null>(null)
  const [editFormData, setEditFormData] = useState<Partial<DeliveryChallan>>({})
  const [modalLoading, setModalLoading] = useState(false)

  useEffect(() => {
    fetchChallans()
  }, [])

  const fetchChallans = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/delivery-challan')
      if (response.ok) {
        const data = await response.json()
        setChallans(data.challans || data)
      }
    } catch (error) {
      console.error('Error fetching delivery challans:', error)
    } finally {
      setLoading(false)
    }
  }

  const fetchChallanDetails = async (id: string) => {
    try {
      setModalLoading(true)
      console.log('Fetching challan details for ID:', id)
      
      const response = await fetch(`/api/delivery-challan/${id}`)
      console.log('Response status:', response.status)
      console.log('Response headers:', response.headers)
      
      if (response.ok) {
        const data = await response.json()
        console.log('Raw API response:', JSON.stringify(data, null, 2))
        
        // Check if data is empty or null
        if (!data || Object.keys(data).length === 0) {
          console.error('Empty data received from API')
          alert('No data found for this delivery challan')
          return
        }
        
        // Ensure required fields have default values
        const normalizedData = {
          ...data,
          status: data.status || 'PENDING',
          dispatchMethod: data.dispatchMethod || 'SELF',
          items: data.items || [],
          challanDate: data.challanDate || new Date().toISOString(),
          deliveryDate: data.deliveryDate || null,
          clientName: data.clientName || data.client?.clientName || 'Unknown Client',
          clientContact: data.clientContact || data.client?.phone || null,
          deliveryAddress: data.deliveryAddress || '',
          totalQuantity: data.totalQuantity || 0
        }
        
        console.log('Normalized data:', normalizedData)
        setSelectedChallan(normalizedData)
        setEditFormData(normalizedData)
      } else {
        console.error('API Response not ok:', response.status, response.statusText)
        const errorText = await response.text()
        console.error('Error response body:', errorText)
        
        if (response.status === 404) {
          alert('Delivery challan not found')
        } else if (errorText.includes('<!DOCTYPE html>')) {
          alert('API endpoint not found. Please check if /api/delivery-challan/[id]/route.ts exists')
        } else {
          alert(`Failed to load challan details: ${response.status} ${response.statusText}`)
        }
      }
    } catch (error) {
      console.error('Network error fetching challan details:', error)
      alert('Network error while loading challan details. Please check your internet connection.')
    } finally {
      setModalLoading(false)
    }
  }

  const handleView = async (challan: DeliveryChallan) => {
    // Set basic challan data immediately for better UX
    setSelectedChallan({
      ...challan,
      items: challan.items || [],
      status: challan.status || 'PENDING',
      dispatchMethod: challan.dispatchMethod || 'SELF'
    })
    setViewModalOpen(true)
    
    // Then fetch detailed data in the background
    await fetchChallanDetails(challan.id)
  }

  const handleEdit = async (challan: DeliveryChallan) => {
    // Set basic challan data immediately for better UX
    const basicData = {
      ...challan,
      items: challan.items || [],
      status: challan.status || 'PENDING',
      dispatchMethod: challan.dispatchMethod || 'SELF'
    }
    setSelectedChallan(basicData)
    setEditFormData(basicData)
    setEditModalOpen(true)
    
    // Then fetch detailed data in the background
    await fetchChallanDetails(challan.id)
  }

  const handleSaveEdit = async () => {
    if (!selectedChallan) return

    try {
      setModalLoading(true)
      const response = await fetch(`/api/delivery-challan/${selectedChallan.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(editFormData)
      })

      if (response.ok) {
        const updatedChallan = await response.json()
        setChallans(challans.map(c => c.id === selectedChallan.id ? updatedChallan : c))
        setEditModalOpen(false)
        setSelectedChallan(null)
      }
    } catch (error) {
      console.error('Error updating challan:', error)
    } finally {
      setModalLoading(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Are you sure you want to delete this delivery challan?')) return

    try {
      const response = await fetch(`/api/delivery-challan/${id}`, {
        method: 'DELETE'
      })
      
      if (response.ok) {
        setChallans(challans.filter(challan => challan.id !== id))
      }
    } catch (error) {
      console.error('Error deleting delivery challan:', error)
    }
  }

  const closeModals = () => {
    setViewModalOpen(false)
    setEditModalOpen(false)
    setSelectedChallan(null)
    setEditFormData({})
  }

  const filteredChallans = challans.filter(challan => {
    const matchesSearch = challan.challanNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         challan.clientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         challan.purchaseOrder?.poNumber.toLowerCase().includes(searchTerm.toLowerCase())
    
    const matchesStatus = statusFilter === 'all' || challan.status === statusFilter
    
    let matchesDate = true
    if (dateFilter !== 'all') {
      const challanDate = new Date(challan.challanDate)
      const today = new Date()
      const daysDiff = Math.floor((today.getTime() - challanDate.getTime()) / (1000 * 60 * 60 * 24))
      
      switch (dateFilter) {
        case 'today':
          matchesDate = daysDiff === 0
          break
        case 'week':
          matchesDate = daysDiff <= 7
          break
        case 'month':
          matchesDate = daysDiff <= 30
          break
      }
    }
    
    return matchesSearch && matchesStatus && matchesDate
  })

  const ViewModal = () => {
  if (!viewModalOpen || !selectedChallan) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={closeModals}></div>
        
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full">
          {modalLoading ? (
            <div className="flex justify-center items-center p-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">Loading challan details...</span>
            </div>
          ) : !selectedChallan ? (
            <div className="flex justify-center items-center p-12">
              <div className="text-center">
                <X className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">No Data Available</h3>
                <p className="mt-1 text-sm text-gray-500">Unable to load challan details.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-white bg-opacity-20 rounded-lg">
                      <Eye className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-white">
                        Delivery Challan
                      </h3>
                      <p className="text-blue-100 text-sm mt-1">
                        {selectedChallan.challanNumber}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={closeModals} 
                    className="text-white hover:bg-white hover:bg-opacity-20 p-2 rounded-lg transition-all"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>
              </div>

              <div className="px-6 py-6">
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-5 rounded-xl border border-gray-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-blue-100 rounded-lg">
                        <Calendar className="h-4 w-4 text-blue-600" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">Basic Information</h4>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Challan Number</label>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{selectedChallan.challanNumber}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Date</label>
                        <p className="text-sm text-gray-900 mt-1">{new Date(selectedChallan.challanDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Status</label>
                        <div className="mt-1">
                          <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${statusColors[selectedChallan.status || 'PENDING']}`}>
                            {selectedChallan.status ? selectedChallan.status.replace('_', ' ') : 'PENDING'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Total Quantity</label>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{selectedChallan.totalQuantity}</p>
                      </div>
                    </div>
                    {selectedChallan.purchaseOrder && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="text-sm font-medium text-gray-500">Purchase Order Reference</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {selectedChallan.purchaseOrder.poNumber} - {new Date(selectedChallan.purchaseOrder.poDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    {selectedChallan.referenceNumber && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="text-sm font-medium text-gray-500">Reference Number</label>
                        <p className="text-sm text-gray-900 mt-1">{selectedChallan.referenceNumber}</p>
                      </div>
                    )}
                  </div>

                  {/* Client Info */}
                  <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-5 rounded-xl border border-blue-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-blue-500 rounded-lg">
                        <User className="h-4 w-4 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">Client Information</h4>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Client Name</label>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{selectedChallan.clientName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Contact</label>
                        <p className="text-sm text-gray-900 mt-1">{selectedChallan.clientContact || 'N/A'}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          Delivery Address
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{selectedChallan.deliveryAddress}</p>
                      </div>
                    </div>
                  </div>

                  {/* Delivery Info */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-100 p-5 rounded-xl border border-green-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-green-500 rounded-lg">
                        <Truck className="h-4 w-4 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">Delivery Information</h4>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500">Dispatch Method</label>
                        <p className="text-sm text-gray-900 mt-1">{dispatchMethodLabels[selectedChallan.dispatchMethod]}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Delivery Date</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {selectedChallan.deliveryDate ? new Date(selectedChallan.deliveryDate).toLocaleDateString() : 'Not scheduled'}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Delivered By</label>
                        <p className="text-sm text-gray-900 mt-1">{selectedChallan.deliveredBy || 'Not assigned'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Received By</label>
                        <p className="text-sm text-gray-900 mt-1">{selectedChallan.receivedBy || 'Not received'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Items */}
                  <div className="bg-gradient-to-br from-purple-50 to-purple-100 p-5 rounded-xl border border-purple-200 shadow-sm">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="p-1.5 bg-purple-500 rounded-lg">
                        <Truck className="h-4 w-4 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">Items to Deliver</h4>
                    </div>
                    <div className="overflow-x-auto bg-white rounded-lg">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                          <tr>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">#</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Product</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                            <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quantity</th>
                          </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                          {selectedChallan.items && selectedChallan.items.length > 0 ? (
                            selectedChallan.items.map((item, index) => (
                              <tr key={item.id} className="hover:bg-gray-50">
                                <td className="px-4 py-3">
                                  <div className="w-7 h-7 bg-purple-100 rounded-full flex items-center justify-center">
                                    <span className="text-xs font-bold text-purple-700">{index + 1}</span>
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <div>
                                    <div className="text-sm font-medium text-gray-900">
                                      {item.product?.name || 'Unknown Product'}
                                    </div>
                                    {item.product?.productCode && (
                                      <div className="text-xs text-gray-500 mt-0.5">Code: {item.product.productCode}</div>
                                    )}
                                  </div>
                                </td>
                                <td className="px-4 py-3">
                                  <p className="text-sm text-gray-600 max-w-md">
                                    {item.description || item.product?.description || '-'}
                                  </p>
                                </td>
                                <td className="px-4 py-3">
                                  <span className="inline-flex items-center px-2.5 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                    {item.quantity || 0} {item.unit || 'PCS'}
                                  </span>
                                </td>
                              </tr>
                            ))
                          ) : (
                            <tr>
                              <td colSpan={4} className="px-4 py-12 text-center">
                                <Truck className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                                <p className="text-sm font-medium text-gray-900">No items found</p>
                                <p className="text-sm text-gray-500 mt-1">This delivery challan has no items</p>
                              </td>
                            </tr>
                          )}
                        </tbody>
                      </table>
                    </div>

                    {/* Summary */}
                    {selectedChallan.items && selectedChallan.items.length > 0 && (
                      <div className="mt-4 p-4 bg-white rounded-lg border-2 border-purple-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6">
                            <div>
                              <span className="text-sm text-gray-600">Total Items</span>
                              <p className="text-2xl font-bold text-gray-900">{selectedChallan.items.length}</p>
                            </div>
                            <div className="h-12 w-px bg-gray-300"></div>
                            <div>
                              <span className="text-sm text-gray-600">Total Quantity</span>
                              <p className="text-2xl font-bold text-purple-600">{selectedChallan.totalQuantity}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-gray-600">Delivering To</span>
                            <p className="text-sm font-semibold text-gray-900">{selectedChallan.clientName}</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Footer */}
              {/* Footer - Update this section */}
<div className="bg-gray-50 px-6 py-4 border-t border-gray-200">
  <div className="flex justify-between items-center">
    <p className="text-sm text-gray-600">
      Created on {new Date(selectedChallan.createdAt || selectedChallan.challanDate).toLocaleDateString()}
    </p>
    <div className="flex gap-3">
      <button
        onClick={async () => {
          try {
            const { downloadDeliveryChallanPDF } = await import('@/app/utils/deliveryChallanPDF');
            await downloadDeliveryChallanPDF(selectedChallan)
          } catch (error) {
            console.error('Error downloading PDF:', error)
            alert('Failed to download PDF')
          }
        }}
        className="px-5 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-all font-medium flex items-center gap-2"
      >
        <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        Download PDF
      </button>
      <button
        onClick={closeModals}
        className="px-5 py-2.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-all font-medium"
      >
        Close
      </button>
    </div>
  </div>
</div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

  const EditModal = () => {
  const [products, setProducts] = useState<any[]>([])
  const [purchaseOrders, setPurchaseOrders] = useState<any[]>([])
  const [editItems, setEditItems] = useState<any[]>([])
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [initialLoading, setInitialLoading] = useState(false)
  const [saving, setSaving] = useState(false)
  const [alertMessage, setAlertMessage] = useState<{ type: 'success' | 'error', message: string } | null>(null)

  useEffect(() => {
    if (editModalOpen) {
      fetchProducts()
      fetchPurchaseOrders()
      if (selectedChallan?.items) {
        // Initialize items with description from product if not already set
        const initializedItems = selectedChallan.items.map(item => ({
          ...item,
          description: item.description || item.product?.description || '',
          unit: item.unit || item.product?.unit || 'PCS'
        }))
        setEditItems(initializedItems)
      }
    }
    // Clear alert when modal opens
    setAlertMessage(null)
  }, [editModalOpen, selectedChallan])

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
    const newItem = {
      id: `temp-${Date.now()}`,
      productId: '',
      quantity: 1,
      unit: 'PCS',
      description: '',
      product: null,
      isNew: true
    }
    setEditItems([...editItems, newItem])
    // Clear any existing alert
    setAlertMessage(null)
  }

  const handleRemoveItem = (index: number) => {
    if (confirm('Are you sure you want to remove this item?')) {
      setEditItems(editItems.filter((_, i) => i !== index))
      setAlertMessage(null)
    }
  }

  const handleItemChange = (index: number, field: string, value: any) => {
    const updatedItems = [...editItems]
    updatedItems[index] = { ...updatedItems[index], [field]: value }

    // If product changes, auto-fill description and unit
    if (field === 'productId') {
      const selectedProduct = products.find(p => p.id === value)
      if (selectedProduct) {
        updatedItems[index].product = selectedProduct
        updatedItems[index].description = selectedProduct.description || ''
        updatedItems[index].unit = selectedProduct.unit || 'PCS'
      }
    }

    setEditItems(updatedItems)
    // Clear any existing alert when making changes
    setAlertMessage(null)
  }

  const handleSaveEdit = async () => {
    if (!selectedChallan) return

    // Clear previous alerts
    setAlertMessage(null)

    // Validate items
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

      // Calculate total quantity
      const totalQuantity = editItems.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0)

      const updateData = {
        ...editFormData,
        totalQuantity,
        items: editItems.map(item => ({
          id: item.isNew ? undefined : item.id,
          productId: item.productId,
          quantity: parseFloat(item.quantity),
          unit: item.unit,
          description: item.description
        }))
      }

      const response = await fetch(`/api/delivery-challan/${selectedChallan.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(updateData)
      })

      if (response.ok) {
        const updatedChallan = await response.json()
        setChallans(challans.map(c => c.id === selectedChallan.id ? updatedChallan : c))
        
        // Show success message
        setAlertMessage({ type: 'success', message: 'Delivery challan updated successfully!' })
        
        // Wait 1.5 seconds then close and refresh
        setTimeout(async () => {
          setEditModalOpen(false)
          setSelectedChallan(null)
          await fetchChallans()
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

  if (!editModalOpen || !selectedChallan || !editFormData) return null

  const totalQuantity = editItems.reduce((sum, item) => sum + (parseFloat(item.quantity) || 0), 0)

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={!saving ? closeModals : undefined}></div>
        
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
                onClick={closeModals} 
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, challanNumber: e.target.value }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, challanDate: e.target.value }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, status: e.target.value as any }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, purchaseOrderId: e.target.value }))}
                      disabled={saving}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                    >
                      <option value="">No PO Reference</option>
                      {purchaseOrders.map(po => (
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, referenceNumber: e.target.value }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, dispatchMethod: e.target.value as any }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, deliveryDate: e.target.value }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, deliveredBy: e.target.value }))}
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
                      onChange={(e) => setEditFormData(prev => ({ ...prev, receivedBy: e.target.value }))}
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
                    onChange={(e) => setEditFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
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
                    {editItems.map((item, index) => (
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
                              {products.map(product => (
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
                        <p className="text-sm text-gray-500">Click "Add Item" to start adding products</p>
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
                  onClick={closeModals}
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

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Delivery Challans</h1>
          <p className="text-gray-600 mt-2">Manage your delivery challans and track deliveries</p>
        </div>
        <Link 
          href="/delivery-challans/create"
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg flex items-center gap-2 transition-colors"
        >
          <Plus className="h-5 w-5" />
          New Delivery Challan
        </Link>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg shadow-sm border p-6 mb-6">
        <div className="flex flex-wrap gap-4">
          {/* Search */}
          <div className="flex-1 min-w-64">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
              <input
                type="text"
                placeholder="Search by challan number, client, PO number..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="min-w-40">
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Status</option>
              <option value="DRAFT">Draft</option>
              <option value="PENDING">Pending</option>
              <option value="CONFIRMED">Confirmed</option>
              <option value="IN_TRANSIT">In Transit</option>
              <option value="OUT_FOR_DELIVERY">Out for Delivery</option>
              <option value="DELIVERED">Delivered</option>
              <option value="PARTIALLY_DELIVERED">Partially Delivered</option>
            </select>
          </div>

          {/* Date Filter */}
          <div className="min-w-40">
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              value={dateFilter}
              onChange={(e) => setDateFilter(e.target.value)}
            >
              <option value="all">All Dates</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
            </select>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Truck className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Challans</p>
              <p className="text-2xl font-bold text-gray-900">{challans.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-yellow-100 rounded-lg">
              <Calendar className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Pending</p>
              <p className="text-2xl font-bold text-gray-900">
                {challans.filter(c => c.status === 'PENDING').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <Truck className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">In Transit</p>
              <p className="text-2xl font-bold text-gray-900">
                {challans.filter(c => c.status === 'IN_TRANSIT').length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <User className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Delivered</p>
              <p className="text-2xl font-bold text-gray-900">
                {challans.filter(c => c.status === 'DELIVERED').length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Challans Table */}
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Challan Details
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Reference
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Items
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Delivery
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredChallans.map((challan) => (
                <tr key={challan.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {challan.challanNumber}
                      </div>
                      <div className="text-sm text-gray-500">
                        {new Date(challan.challanDate).toLocaleDateString()}
                      </div>
                    </div>
                  </td>
                  
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        {challan.clientName}
                      </div>
                      {challan.clientContact && (
                        <div className="text-sm text-gray-500">
                          {challan.clientContact}
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      {challan.purchaseOrder?.poNumber && (
                        <div>PO: {challan.purchaseOrder.poNumber}</div>
                      )}
                      {!challan.purchaseOrder && (
                        <span className="text-gray-500">Direct</span>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {challan.totalQuantity} items
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[challan.status || 'PENDING']}`}>
                      {challan.status ? challan.status.replace('_', ' ') : 'PENDING'}
                    </span>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">
                      <div>{dispatchMethodLabels[challan.dispatchMethod]}</div>
                      {challan.deliveryDate && (
                        <div className="text-sm text-gray-500">
                          {new Date(challan.deliveryDate).toLocaleDateString()}
                        </div>
                      )}
                    </div>
                  </td>

                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => handleView(challan)}
                        className="text-blue-600 hover:text-blue-900 transition-colors"
                        title="View Details"
                      >
                        <Eye className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(challan)}
                        className="text-indigo-600 hover:text-indigo-900 transition-colors"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(challan.id)}
                        className="text-red-600 hover:text-red-900 transition-colors"
                        title="Delete"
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

        {filteredChallans.length === 0 && (
          <div className="text-center py-12">
            <Truck className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No delivery challans found</h3>
            <p className="mt-1 text-sm text-gray-500">
              {searchTerm || statusFilter !== 'all' || dateFilter !== 'all'
                ? 'Try adjusting your search or filter criteria.'
                : 'Get started by creating a new delivery challan.'
              }
            </p>
            {!searchTerm && statusFilter === 'all' && dateFilter === 'all' && (
              <div className="mt-6">
                <Link
                  href="/delivery-challans/create"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  New Delivery Challan
                </Link>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modals */}
      <ViewModal />
      <EditModal />
    </div>
  )
}