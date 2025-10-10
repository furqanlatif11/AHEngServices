// src/app/dashboard/delivery-challans/components/ViewModal.tsx

import { X, Eye, Calendar, User, Truck, MapPin } from 'lucide-react'
import { DeliveryChallan, statusColors, dispatchMethodLabels } from '@/types'

interface ViewModalProps {
  isOpen: boolean
  challan: DeliveryChallan | null
  loading: boolean
  onClose: () => void
}

export default function ViewModal({ isOpen, challan, loading, onClose }: ViewModalProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div className="fixed inset-0 transition-opacity bg-gray-500 bg-opacity-75" onClick={onClose}></div>
        
        <div className="inline-block align-bottom bg-white rounded-lg text-left overflow-hidden shadow-xl transform transition-all sm:my-8 sm:align-middle sm:max-w-5xl sm:w-full">
          {loading ? (
            <div className="flex justify-center items-center p-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <span className="ml-3 text-gray-600">Loading challan details...</span>
            </div>
          ) : !challan ? (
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
                        {challan.challanNumber}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={onClose} 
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
                        <p className="text-sm font-semibold text-gray-900 mt-1">{challan.challanNumber}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Date</label>
                        <p className="text-sm text-gray-900 mt-1">{new Date(challan.challanDate).toLocaleDateString()}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Status</label>
                        <div className="mt-1">
                          <span className={`inline-flex px-2.5 py-1 text-xs font-semibold rounded-full ${statusColors[challan.status || 'PENDING']}`}>
                            {challan.status ? challan.status.replace('_', ' ') : 'PENDING'}
                          </span>
                        </div>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Total Quantity</label>
                        <p className="text-sm font-semibold text-gray-900 mt-1">{challan.totalQuantity}</p>
                      </div>
                    </div>
                    {challan.purchaseOrder && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="text-sm font-medium text-gray-500">Purchase Order Reference</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {challan.purchaseOrder.poNumber} - {new Date(challan.purchaseOrder.poDate).toLocaleDateString()}
                        </p>
                      </div>
                    )}
                    {challan.referenceNumber && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <label className="text-sm font-medium text-gray-500">Reference Number</label>
                        <p className="text-sm text-gray-900 mt-1">{challan.referenceNumber}</p>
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
                        <p className="text-sm font-semibold text-gray-900 mt-1">{challan.clientName}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Contact</label>
                        <p className="text-sm text-gray-900 mt-1">{challan.clientContact || 'N/A'}</p>
                      </div>
                      <div className="md:col-span-2">
                        <label className="text-sm font-medium text-gray-500 flex items-center gap-1.5">
                          <MapPin className="h-4 w-4" />
                          Delivery Address
                        </label>
                        <p className="text-sm text-gray-900 mt-1">{challan.deliveryAddress}</p>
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
                        <p className="text-sm text-gray-900 mt-1">{dispatchMethodLabels[challan.dispatchMethod]}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Delivery Date</label>
                        <p className="text-sm text-gray-900 mt-1">
                          {challan.deliveryDate ? new Date(challan.deliveryDate).toLocaleDateString() : 'Not scheduled'}
                        </p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Delivered By</label>
                        <p className="text-sm text-gray-900 mt-1">{challan.deliveredBy || 'Not assigned'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500">Received By</label>
                        <p className="text-sm text-gray-900 mt-1">{challan.receivedBy || 'Not received'}</p>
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
                          {challan.items && challan.items.length > 0 ? (
                            challan.items.map((item, index) => (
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
                                    {item.description || '-'}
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
                    {challan.items && challan.items.length > 0 && (
                      <div className="mt-4 p-4 bg-white rounded-lg border-2 border-purple-200">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6">
                            <div>
                              <span className="text-sm text-gray-600">Total Items</span>
                              <p className="text-2xl font-bold text-gray-900">{challan.items.length}</p>
                            </div>
                            <div className="h-12 w-px bg-gray-300"></div>
                            <div>
                              <span className="text-sm text-gray-600">Total Quantity</span>
                              <p className="text-2xl font-bold text-purple-600">{challan.totalQuantity}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <span className="text-sm text-gray-600">Delivering To</span>
                            <p className="text-sm font-semibold text-gray-900">{challan.clientName}</p>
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
                    Created on {new Date(challan.createdAt || challan.challanDate).toLocaleDateString()}
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={async () => {
                        try {
                          const { downloadDeliveryChallanPDF } = await import('@/app/utils/deliveryChallanPDF')
                          await downloadDeliveryChallanPDF(challan)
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
                      onClick={onClose}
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