// src/app/dashboard/delivery-challans/page.tsx
'use client'

import { useState, useEffect } from 'react'
import { Plus, Truck } from 'lucide-react'
import Link from 'next/link'

// Import types
import { DeliveryChallan } from '@/types'

// Import components
import DeliveryStats from './_components/DeliveryStats'
import DeliveryFilters from './_components/DeliveryFilters'
import DeliveryTable from './_components/DeliveryTable'
import ViewModal from './_components/ViewModal'
import EditModal from './_components/EditModal'

export default function DeliveryChallansPage() {
  // State management
  const [challans, setChallans] = useState<DeliveryChallan[]>([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  
  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedChallan, setSelectedChallan] = useState<DeliveryChallan | null>(null)
  const [modalLoading, setModalLoading] = useState(false)

  // Fetch challans on component mount
  useEffect(() => {
    fetchChallans()
  }, [])

  // API Functions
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
      const response = await fetch(`/api/delivery-challan/${id}`)
      
      if (response.ok) {
        const data = await response.json()
        
        // Normalize data with defaults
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
        
        setSelectedChallan(normalizedData)
      } else {
        console.error('Failed to load challan details')
        alert('Failed to load challan details')
      }
    } catch (error) {
      console.error('Error fetching challan details:', error)
      alert('Network error while loading challan details')
    } finally {
      setModalLoading(false)
    }
  }

  // Handler Functions
  const handleView = async (challan: DeliveryChallan) => {
    setSelectedChallan({
      ...challan,
      items: challan.items || [],
      status: challan.status || 'PENDING',
      dispatchMethod: challan.dispatchMethod || 'SELF'
    })
    setViewModalOpen(true)
    await fetchChallanDetails(challan.id)
  }

  const handleEdit = async (challan: DeliveryChallan) => {
    const basicData = {
      ...challan,
      items: challan.items || [],
      status: challan.status || 'PENDING',
      dispatchMethod: challan.dispatchMethod || 'SELF'
    }
    setSelectedChallan(basicData)
    setEditModalOpen(true)
    await fetchChallanDetails(challan.id)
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
  }

  const handleSaveSuccess = () => {
    fetchChallans()
  }

  // Filter challans based on search and filters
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

  // Loading state
  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4">
      {/* Header */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl">
          <div className="relative z-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
                    <Truck className="h-8 w-8" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">
                      Delivery Challans
                    </h1>
                    <p className="text-blue-100">
                      Create and manage your delivery challans efficiently
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard/delivery-challans/create"
                  className="flex items-center  gap-2 bg-white/10 backdrop-blur-sm w-full px-10 py-2 border border-white/20 rounded-md hover:bg-white/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  New Delivery Challan
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 backdrop-blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-indigo-400/20 backdrop-blur-3xl" />
        </div>

      {/* Filters */}
      <DeliveryFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
      />

      {/* Stats Cards */}

      {/* Data Table */}
      <DeliveryTable
        challans={filteredChallans}
        onView={handleView}
        onEdit={handleEdit}
        onDelete={handleDelete}
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        dateFilter={dateFilter}
      />

      {/* Modals */}
      <ViewModal
        isOpen={viewModalOpen}
        challan={selectedChallan}
        loading={modalLoading}
        onClose={closeModals}
      />

      <EditModal
        isOpen={editModalOpen}
        challan={selectedChallan}
        onClose={closeModals}
        onSave={handleSaveSuccess}
      />
    </div>
  )
}