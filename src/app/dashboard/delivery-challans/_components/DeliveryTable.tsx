// src/app/dashboard/delivery-challans/components/DeliveryTable.tsx

import { Eye, Edit, Trash2, Truck, Plus } from 'lucide-react'
import Link from 'next/link'
import { DeliveryChallan, statusColors, dispatchMethodLabels } from '@/types'

interface DeliveryTableProps {
  challans: DeliveryChallan[]
  onView: (challan: DeliveryChallan) => void
  onEdit: (challan: DeliveryChallan) => void
  onDelete: (id: string) => void
  searchTerm: string
  statusFilter: string
  dateFilter: string
}

export default function DeliveryTable({
  challans,
  onView,
  onEdit,
  onDelete,
  searchTerm,
  statusFilter,
  dateFilter
}: DeliveryTableProps) {
  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-blue-100 ">
            <tr>
              <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Challan Details
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Client
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Reference
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Items
              </th>
              {/* <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Status
              </th> */}
              <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Delivery
              </th>
              <th className="px-6 py-3 text-left text-sm font-medium text-blue-700 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {challans.map((challan) => (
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

                {/* <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${statusColors[challan.status || 'PENDING']}`}>
                    {challan.status ? challan.status.replace('_', ' ') : 'PENDING'}
                  </span>
                </td> */}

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
                      onClick={() => onView(challan)}
                      className="text-blue-600 hover:text-blue-900 transition-colors"
                      title="View Details"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onEdit(challan)}
                      className="text-indigo-600 hover:text-indigo-900 transition-colors"
                      title="Edit"
                    >
                      <Edit className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(challan.id)}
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

      {challans.length === 0 && (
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
                href="/dashboard/delivery-challans/create"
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
  )
}