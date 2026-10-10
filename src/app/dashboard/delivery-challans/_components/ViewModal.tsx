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
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/45 p-3 backdrop-blur-sm sm:p-6">
      <div className="flex items-center justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
        <div
          className="fixed inset-0"
          aria-hidden="true"
          onClick={onClose}
        />

        <div role="dialog" aria-modal="true" aria-label="Delivery challan details" className="relative inline-block w-full max-w-5xl transform overflow-hidden rounded-2xl border border-line bg-surface text-left align-bottom shadow-2xl sm:my-8 sm:align-middle">
          {loading ? (
            <div className="flex items-center justify-center gap-3 p-12" role="status">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-brand border-t-transparent motion-reduce:animate-none"></div>
              <span className="text-sm text-muted">Loading challan details...</span>
            </div>
          ) : !challan ? (
            <div className="flex items-center justify-center p-12">
              <div className="text-center">
                <X className="mx-auto h-10 w-10 text-muted" />
                <h3 className="mt-3 text-sm font-semibold text-text">No data available</h3>
                <p className="mt-1 text-sm text-muted">Unable to load challan details.</p>
              </div>
            </div>
          ) : (
            <>
              {/* Header */}
              <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-brand-soft p-2.5 text-brand">
                      <Eye className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text">Delivery challan</h3>
                      <p className="mt-0.5 text-sm text-muted">
                        {challan.challanNumber}
                      </p>
                    </div>
                  </div>
                  <button 
                    onClick={onClose} 
                    aria-label="Close delivery challan details"
                    className="rounded-lg p-2 text-muted transition hover:bg-canvas hover:text-text"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="max-h-[72vh] overflow-y-auto px-5 py-5 sm:px-6">
                <div className="space-y-6">
                  {/* Basic Info */}
                  <div className="rounded-xl border border-line bg-surface p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="rounded-lg bg-brand-soft p-1.5 text-brand">
                        <Calendar className="h-4 w-4" />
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
                  <div className="rounded-xl border border-line bg-canvas p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="rounded-lg bg-brand-soft p-1.5 text-brand">
                        <User className="h-4 w-4" />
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
                  <div className="rounded-xl border border-line bg-surface p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="rounded-lg bg-brand-soft p-1.5 text-brand">
                        <Truck className="h-4 w-4" />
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
                  <div className="rounded-xl border border-line bg-canvas p-5">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="rounded-lg bg-brand-soft p-1.5 text-brand">
                        <Truck className="h-4 w-4" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">Items to Deliver</h4>
                    </div>
                    <div className="overflow-x-auto rounded-lg border border-line bg-surface">
                      <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-canvas">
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
              <div className="flex flex-col gap-3 border-t border-line bg-canvas px-5 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6">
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
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand/90"
                    >
                      <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download PDF
                    </button>
                    <button
                      onClick={onClose}
                      className="min-h-10 rounded-lg border border-line bg-surface px-4 py-2 text-sm font-medium text-text transition hover:bg-canvas"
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