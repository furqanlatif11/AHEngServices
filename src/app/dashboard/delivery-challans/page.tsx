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

    const totalValue = selectedChallan.items?.reduce((sum, item) => sum + (item.totalPrice || 0), 0) || 0

    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={closeModals}></div>
          
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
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
                <div className="bg-white px-6 pt-6 pb-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">
                      Delivery Challan Details
                    </h3>
                    <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    {/* Basic Info */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Challan Number</label>
                          <p className="text-sm text-gray-900">{selectedChallan.challanNumber}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Date</label>
                          <p className="text-sm text-gray-900">{new Date(selectedChallan.challanDate).toLocaleDateString()}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Status</label>
                          <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[selectedChallan.status || 'PENDING']}`}>
                            {selectedChallan.status ? selectedChallan.status.replace('_', ' ') : 'PENDING'}
                          </span>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Total Items</label>
                          <p className="text-sm text-gray-900">{selectedChallan.totalQuantity}</p>
                        </div>
                      </div>
                    </div>

                    {/* Client Info */}
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Client Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Client Name</label>
                          <p className="text-sm text-gray-900">{selectedChallan.clientName}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Contact</label>
                          <p className="text-sm text-gray-900">{selectedChallan.clientContact || 'N/A'}</p>
                        </div>
                        <div className="md:col-span-2">
                          <label className="text-sm font-medium text-gray-500">Delivery Address</label>
                          <p className="text-sm text-gray-900">{selectedChallan.deliveryAddress}</p>
                        </div>
                      </div>
                    </div>

                    {/* Delivery Info */}
                    <div className="bg-green-50 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Delivery Information</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                          <label className="text-sm font-medium text-gray-500">Dispatch Method</label>
                          <p className="text-sm text-gray-900">{dispatchMethodLabels[selectedChallan.dispatchMethod]}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Delivery Date</label>
                          <p className="text-sm text-gray-900">
                            {selectedChallan.deliveryDate ? new Date(selectedChallan.deliveryDate).toLocaleDateString() : 'N/A'}
                          </p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Delivered By</label>
                          <p className="text-sm text-gray-900">{selectedChallan.deliveredBy || 'N/A'}</p>
                        </div>
                        <div>
                          <label className="text-sm font-medium text-gray-500">Received By</label>
                          <p className="text-sm text-gray-900">{selectedChallan.receivedBy || 'N/A'}</p>
                        </div>
                      </div>
                    </div>

                    {/* Items */}
                    <div>
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Items</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                          <thead className="bg-gray-50">
                            <tr>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Quantity</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Unit Price</th>
                              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
                            </tr>
                          </thead>
                          <tbody className="bg-white divide-y divide-gray-200">
                            {selectedChallan.items && selectedChallan.items.length > 0 ? (
                              selectedChallan.items.map((item) => (
                                <tr key={item.id}>
                                  <td className="px-4 py-3">
                                    <div>
                                      <div className="text-sm font-medium text-gray-900">
                                        {item.product?.name || 'Unknown Product'}
                                      </div>
                                      {item.product?.productCode && (
                                        <div className="text-xs text-gray-500">Code: {item.product.productCode}</div>
                                      )}
                                    </div>
                                  </td>
                                  <td className="px-4 py-3 text-sm text-gray-900">
                                    {item.quantity || 0} {item.unit || ''}
                                  </td>
                                  <td className="px-4 py-3 text-sm text-gray-900">
                                    ${(item.unitPrice || 0).toFixed(2)}
                                  </td>
                                  <td className="px-4 py-3 text-sm font-medium text-gray-900">
                                    ${(item.totalPrice || 0).toFixed(2)}
                                  </td>
                                </tr>
                              ))
                            ) : (
                              <tr>
                                <td colSpan={4} className="px-4 py-8 text-center text-gray-500">
                                  No items found
                                </td>
                              </tr>
                            )}
                          </tbody>
                        </table>
                      </div>
                      <div className="mt-4 flex justify-end">
                        <div className="text-lg font-bold text-gray-900">
                          Total Value: ${totalValue.toFixed(2)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 px-6 py-4">
                  <div className="flex justify-end">
                    <button
                      onClick={closeModals}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Close
                    </button>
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
    if (!editModalOpen || !selectedChallan || !editFormData) return null

    return (
      <div className="fixed inset-0 z-50 overflow-y-auto">
        <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
          <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={closeModals}></div>
          
          <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-4xl sm:w-full">
            {modalLoading ? (
              <div className="flex justify-center items-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              </div>
            ) : (
              <>
                <div className="bg-white px-6 pt-6 pb-4">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">
                      Edit Delivery Challan
                    </h3>
                    <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                      <X className="h-6 w-6" />
                    </button>
                  </div>

                  <div className="space-y-6 max-h-96 overflow-y-auto">
                    {/* Basic Information */}
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Basic Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Challan Number
                          </label>
                          <input
                            type="text"
                            value={editFormData.challanNumber || ''}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, challanNumber: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Status
                          </label>
                          <select
                            value={editFormData.status || ''}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, status: e.target.value as any }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    </div>

                    {/* Delivery Information */}
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <h4 className="text-lg font-medium text-gray-900 mb-4">Delivery Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Dispatch Method
                          </label>
                          <select
                            value={editFormData.dispatchMethod || ''}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, dispatchMethod: e.target.value as any }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          >
                            <option value="SELF">Self Delivery</option>
                            <option value="CARGO">Cargo Service</option>
                            <option value="DAEWOO">Daewoo Express</option>
                            <option value="TCS">TCS Courier</option>
                            <option value="CUSTOM_TRANSPORT">Custom Transport</option>
                          </select>
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Delivery Date
                          </label>
                          <input
                            type="date"
                            value={editFormData.deliveryDate ? editFormData.deliveryDate.split('T')[0] : ''}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, deliveryDate: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Delivered By
                          </label>
                          <input
                            type="text"
                            value={editFormData.deliveredBy || ''}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, deliveredBy: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Name of delivery person"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            Received By
                          </label>
                          <input
                            type="text"
                            value={editFormData.receivedBy || ''}
                            onChange={(e) => setEditFormData(prev => ({ ...prev, receivedBy: e.target.value }))}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            placeholder="Name of receiver"
                          />
                        </div>
                      </div>
                      <div className="mt-4">
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Delivery Address
                        </label>
                        <textarea
                          value={editFormData.deliveryAddress || ''}
                          onChange={(e) => setEditFormData(prev => ({ ...prev, deliveryAddress: e.target.value }))}
                          rows={3}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gray-50 px-6 py-4">
                  <div className="flex justify-end space-x-3">
                    <button
                      onClick={closeModals}
                      className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveEdit}
                      disabled={modalLoading}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center gap-2"
                    >
                      {modalLoading ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4" />
                          Save Changes
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </>
            )}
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