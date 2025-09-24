'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { 
  ArrowLeft, 
  Edit, 
  Printer, 
  Download, 
  Truck, 
  Calendar, 
  MapPin, 
  User, 
  Package,
  Clock,
  Phone,
  Mail,
  Building,
  FileText,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import Link from 'next/link'

interface DeliveryChallan {
  id: string
  challanNumber: string
  challanDate: string
  orderDate?: string
  orderNumber?: string
  referenceNumber?: string
  dispatchDate?: string
  dispatchMethod: 'SELF' | 'CARGO' | 'DAEWOO' | 'TCS' | 'CUSTOM_TRANSPORT'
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
  createdAt: string
  updatedAt: string
  client: {
    id: string
    clientName: string
    contactPerson?: string
    email?: string
    phone?: string
    address?: string
    city?: string
    country?: string
  }
  purchaseOrder?: {
    id: string
    poNumber: string
    poDate: string
    grandTotal: number
  }
  quotation?: {
    id: string
    quoteNo: string
    quoteDate: string
    grandTotal: number
  }
  items: Array<{
    id: string
    quantity: number
    unit: string
    unitPrice: number
    totalPrice: number
    description?: string
    product: {
      id: string
      name: string
      productCode?: string
      description?: string
    }
  }>
}

interface Props {
  challanId: string
}

const statusColors = {
  DRAFT: 'bg-gray-100 text-gray-800 border-gray-200',
  PENDING: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  CONFIRMED: 'bg-blue-100 text-blue-800 border-blue-200',
  IN_TRANSIT: 'bg-purple-100 text-purple-800 border-purple-200',
  OUT_FOR_DELIVERY: 'bg-indigo-100 text-indigo-800 border-indigo-200',
  DELIVERED: 'bg-green-100 text-green-800 border-green-200',
  PARTIALLY_DELIVERED: 'bg-orange-100 text-orange-800 border-orange-200'
}

const dispatchMethodLabels = {
  SELF: 'Self Delivery',
  CARGO: 'Cargo Service',
  DAEWOO: 'Daewoo Express',
  TCS: 'TCS Courier',
  CUSTOM_TRANSPORT: 'Custom Transport'
}

const statusIcons = {
  DRAFT: AlertCircle,
  PENDING: Clock,
  CONFIRMED: CheckCircle,
  IN_TRANSIT: Truck,
  OUT_FOR_DELIVERY: MapPin,
  DELIVERED: CheckCircle,
  PARTIALLY_DELIVERED: Package
}

export default function DeliveryChallanDetail({ challanId }: Props) {
  const router = useRouter()
  const [challan, setChallan] = useState<DeliveryChallan | null>(null)
  const [loading, setLoading] = useState(true)
  const [updating, setUpdating] = useState(false)

  useEffect(() => {
    fetchChallan()
  }, [challanId])

  const fetchChallan = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/delivery-challans/${challanId}`)
      if (response.ok) {
        const data = await response.json()
        setChallan(data)
      } else if (response.status === 404) {
        router.push('/delivery-challans')
      }
    } catch (error) {
      console.error('Error fetching delivery challan:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (newStatus: DeliveryChallan['status']) => {
    if (!challan) return
    
    setUpdating(true)
    try {
      const response = await fetch(`/api/delivery-challans/${challanId}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ status: newStatus })
      })

      if (response.ok) {
        setChallan(prev => prev ? { ...prev, status: newStatus } : null)
      }
    } catch (error) {
      console.error('Error updating status:', error)
    } finally {
      setUpdating(false)
    }
  }

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = async () => {
    try {
      const response = await fetch(`/api/delivery-challans/${challanId}/pdf`)
      if (response.ok) {
        const blob = await response.blob()
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `delivery-challan-${challan?.challanNumber}.pdf`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        window.URL.revokeObjectURL(url)
      }
    } catch (error) {
      console.error('Error downloading PDF:', error)
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  if (!challan) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Delivery Challan Not Found</h1>
          <p className="text-gray-600 mt-2">The requested delivery challan could not be found.</p>
          <Link 
            href="/delivery-challans"
            className="mt-4 inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Delivery Challans
          </Link>
        </div>
      </div>
    )
  }

  const StatusIcon = statusIcons[challan.status]
  const totalValue = challan.items.reduce((sum, item) => sum + item.totalPrice, 0)

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-4">
          <Link 
            href="/delivery-challans"
            className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <ArrowLeft className="h-6 w-6" />
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Delivery Challan #{challan.challanNumber}
            </h1>
            <p className="text-gray-600 mt-1">
              Created on {new Date(challan.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Printer className="h-4 w-4" />
            Print
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
          >
            <Download className="h-4 w-4" />
            Download PDF
          </button>
          <Link
            href={`/delivery-challans/${challan.id}/edit`}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Edit className="h-4 w-4" />
            Edit
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Status and Basic Info */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-gray-900">Status & Information</h2>
              <div className={`inline-flex items-center gap-2 px-3 py-1 text-sm font-medium rounded-full border ${statusColors[challan.status]}`}>
                <StatusIcon className="h-4 w-4" />
                {challan.status.replace('_', ' ')}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Challan Date</p>
                    <p className="text-gray-900">{new Date(challan.challanDate).toLocaleDateString()}</p>
                  </div>
                </div>

                {challan.orderDate && (
                  <div className="flex items-center gap-3">
                    <Calendar className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Order Date</p>
                      <p className="text-gray-900">{new Date(challan.orderDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}

                {challan.dispatchDate && (
                  <div className="flex items-center gap-3">
                    <Truck className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Dispatch Date</p>
                      <p className="text-gray-900">{new Date(challan.dispatchDate).toLocaleDateString()}</p>
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Truck className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Dispatch Method</p>
                    <p className="text-gray-900">{dispatchMethodLabels[challan.dispatchMethod]}</p>
                  </div>
                </div>

                {challan.referenceNumber && (
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-gray-400" />
                    <div>
                      <p className="text-sm font-medium text-gray-700">Reference Number</p>
                      <p className="text-gray-900">{challan.referenceNumber}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-3">
                  <Package className="h-5 w-5 text-gray-400" />
                  <div>
                    <p className="text-sm font-medium text-gray-700">Total Items</p>
                    <p className="text-gray-900">{challan.totalQuantity}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Status Update Buttons */}
            {challan.status !== 'DELIVERED' && (
              <div className="mt-6 pt-6 border-t border-gray-200">
                <p className="text-sm font-medium text-gray-700 mb-3">Update Status:</p>
                <div className="flex flex-wrap gap-2">
                  {challan.status === 'DRAFT' && (
                    <button
                      onClick={() => updateStatus('PENDING')}
                      disabled={updating}
                      className="px-3 py-1 text-sm bg-yellow-100 text-yellow-800 rounded-md hover:bg-yellow-200 disabled:opacity-50"
                    >
                      Mark as Pending
                    </button>
                  )}
                  {['DRAFT', 'PENDING'].includes(challan.status) && (
                    <button
                      onClick={() => updateStatus('CONFIRMED')}
                      disabled={updating}
                      className="px-3 py-1 text-sm bg-blue-100 text-blue-800 rounded-md hover:bg-blue-200 disabled:opacity-50"
                    >
                      Confirm
                    </button>
                  )}
                  {['CONFIRMED', 'PENDING'].includes(challan.status) && (
                    <button
                      onClick={() => updateStatus('IN_TRANSIT')}
                      disabled={updating}
                      className="px-3 py-1 text-sm bg-purple-100 text-purple-800 rounded-md hover:bg-purple-200 disabled:opacity-50"
                    >
                      Mark In Transit
                    </button>
                  )}
                  {challan.status === 'IN_TRANSIT' && (
                    <button
                      onClick={() => updateStatus('OUT_FOR_DELIVERY')}
                      disabled={updating}
                      className="px-3 py-1 text-sm bg-indigo-100 text-indigo-800 rounded-md hover:bg-indigo-200 disabled:opacity-50"
                    >
                      Out for Delivery
                    </button>
                  )}
                  {['IN_TRANSIT', 'OUT_FOR_DELIVERY'].includes(challan.status) && (
                    <button
                      onClick={() => updateStatus('DELIVERED')}
                      disabled={updating}
                      className="px-3 py-1 text-sm bg-green-100 text-green-800 rounded-md hover:bg-green-200 disabled:opacity-50"
                    >
                      Mark as Delivered
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Reference Information */}
          {(challan.purchaseOrder || challan.quotation) && (
            <div className="bg-white rounded-lg shadow-sm border p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Reference Information</h2>
              
              {challan.purchaseOrder && (
                <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-blue-600" />
                    <h3 className="font-medium text-blue-900">Purchase Order</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-blue-800">PO Number:</p>
                      <p className="text-blue-700">{challan.purchaseOrder.poNumber}</p>
                    </div>
                    <div>
                      <p className="font-medium text-blue-800">PO Date:</p>
                      <p className="text-blue-700">{new Date(challan.purchaseOrder.poDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-medium text-blue-800">Total Amount:</p>
                      <p className="text-blue-700">${challan.purchaseOrder.grandTotal.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              )}

              {challan.quotation && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <FileText className="h-5 w-5 text-green-600" />
                    <h3 className="font-medium text-green-900">Quotation</h3>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="font-medium text-green-800">Quote Number:</p>
                      <p className="text-green-700">{challan.quotation.quoteNo}</p>
                    </div>
                    <div>
                      <p className="font-medium text-green-800">Quote Date:</p>
                      <p className="text-green-700">{new Date(challan.quotation.quoteDate).toLocaleDateString()}</p>
                    </div>
                    <div>
                      <p className="font-medium text-green-800">Total Amount:</p>
                      <p className="text-green-700">${challan.quotation.grandTotal.toLocaleString()}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Items */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6">Items</h2>
            
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Product
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Quantity
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Unit Price
                    </th>
                    <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {challan.items.map((item) => (
                    <tr key={item.id}>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {item.product.name}
                          </div>
                          {item.product.productCode && (
                            <div className="text-sm text-gray-500">
                              Code: {item.product.productCode}
                            </div>
                          )}
                          {item.description && (
                            <div className="text-sm text-gray-500 mt-1">
                              {item.description}
                            </div>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        {item.quantity} {item.unit}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                        ${item.unitPrice.toFixed(2)}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        ${item.totalPrice.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="bg-gray-50">
                  <tr>
                    <td colSpan={3} className="px-4 py-3 text-right text-sm font-medium text-gray-900">
                      Total Value:
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-sm font-bold text-gray-900">
                      ${totalValue.toFixed(2)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* Delivery Details */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              Delivery Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-medium text-gray-700 mb-2">Delivery Address</h3>
                <p className="text-gray-900 whitespace-pre-line">{challan.deliveryAddress}</p>
              </div>

              <div className="space-y-4">
                {challan.deliveryDate && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Expected Delivery Date</h3>
                    <p className="text-gray-900">{new Date(challan.deliveryDate).toLocaleDateString()}</p>
                    {challan.deliveryTime && (
                      <p className="text-gray-600 text-sm">at {challan.deliveryTime}</p>
                    )}
                  </div>
                )}

                {challan.deliveredBy && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Delivered By</h3>
                    <p className="text-gray-900">{challan.deliveredBy}</p>
                  </div>
                )}

                {challan.receivedBy && (
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Received By</h3>
                    <p className="text-gray-900">{challan.receivedBy}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Client Information */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <User className="h-5 w-5 text-blue-600" />
              Client Information
            </h2>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-medium text-gray-700">Company Name</h3>
                <p className="text-gray-900 font-medium">{challan.client.clientName}</p>
              </div>

              {challan.client.contactPerson && (
                <div>
                  <h3 className="text-sm font-medium text-gray-700">Contact Person</h3>
                  <p className="text-gray-900">{challan.client.contactPerson}</p>
                </div>
              )}

              {challan.client.email && (
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-400" />
                  <a 
                    href={`mailto:${challan.client.email}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {challan.client.email}
                  </a>
                </div>
              )}

              {challan.client.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-gray-400" />
                  <a 
                    href={`tel:${challan.client.phone}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {challan.client.phone}
                  </a>
                </div>
              )}

              {challan.client.address && (
                <div className="flex items-start gap-2">
                  <Building className="h-4 w-4 text-gray-400 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-medium text-gray-700">Address</h3>
                    <p className="text-gray-900 text-sm">{challan.client.address}</p>
                    {challan.client.city && challan.client.country && (
                      <p className="text-gray-600 text-sm">
                        {challan.client.city}, {challan.client.country}
                      </p>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Activity Timeline */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
              <Clock className="h-5 w-5 text-blue-600" />
              Activity Timeline
            </h2>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-900">Challan Created</p>
                  <p className="text-xs text-gray-500">
                    {new Date(challan.createdAt).toLocaleString()}
                  </p>
                </div>
              </div>

              {challan.updatedAt !== challan.createdAt && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-yellow-600 rounded-full mt-2"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Last Updated</p>
                    <p className="text-xs text-gray-500">
                      {new Date(challan.updatedAt).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {challan.dispatchDate && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-purple-600 rounded-full mt-2"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Dispatched</p>
                    <p className="text-xs text-gray-500">
                      {new Date(challan.dispatchDate).toLocaleString()}
                    </p>
                  </div>
                </div>
              )}

              {challan.status === 'DELIVERED' && (
                <div className="flex items-start gap-3">
                  <div className="flex-shrink-0">
                    <div className="w-2 h-2 bg-green-600 rounded-full mt-2"></div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900">Delivered</p>
                    <p className="text-xs text-gray-500">Status updated to delivered</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white rounded-lg shadow-sm border p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
            
            <div className="space-y-3">
              <Link
                href={`/delivery-challans/${challan.id}/edit`}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Edit className="h-4 w-4" />
                Edit Challan
              </Link>

              <button
                onClick={handlePrint}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Printer className="h-4 w-4" />
                Print Challan
              </button>

              <button
                onClick={handleDownload}
                className="w-full flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Download className="h-4 w-4" />
                Download PDF
              </button>

              {challan.purchaseOrder && (
                <Link
                  href={`/purchase-orders/${challan.purchaseOrder.id}`}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  View Purchase Order
                </Link>
              )}

              {challan.quotation && (
                <Link
                  href={`/quotations/${challan.quotation.id}`}
                  className="w-full flex items-center gap-2 px-4 py-2 text-sm border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <FileText className="h-4 w-4" />
                  View Quotation
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}