// src/app/dashboard/delivery-challans/components/DeliveryStats.tsx

import { Truck, Calendar, User } from 'lucide-react'
import { DeliveryChallan } from '@/types'

interface DeliveryStatsProps {
  challans: DeliveryChallan[]
}

export default function DeliveryStats({ challans }: DeliveryStatsProps) {
  const pendingCount = challans.filter(c => c.status === 'PENDING').length
  const inTransitCount = challans.filter(c => c.status === 'IN_TRANSIT').length
  const deliveredCount = challans.filter(c => c.status === 'DELIVERED').length

  return (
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
            <p className="text-2xl font-bold text-gray-900">{pendingCount}</p>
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
            <p className="text-2xl font-bold text-gray-900">{inTransitCount}</p>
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
            <p className="text-2xl font-bold text-gray-900">{deliveredCount}</p>
          </div>
        </div>
      </div>
    </div>
  )
}