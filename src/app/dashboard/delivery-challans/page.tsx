// src/app/dashboard/delivery-challans/page.tsx
"use client";

import { useState } from "react";
import { AlertCircle, Plus, RotateCw } from "lucide-react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { DASHBOARD_QUERY_KEYS, useDashboardDeliveryChallans } from "@/hooks/useDashboardResources";
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
  DashboardState,
  DashboardTableSkeleton,
} from "../components/common/DashboardPrimitives";

// Import types
import { DeliveryChallan } from "@/types";

// Import components
import DeliveryFilters from "./_components/DeliveryFilters";
import DeliveryTable from "./_components/DeliveryTable";
import ViewModal from "./_components/ViewModal";
import EditModal from "./_components/EditModal";

export default function DeliveryChallansPage() {
  const queryClient = useQueryClient();
  const challansQuery = useDashboardDeliveryChallans();
  const challans = challansQuery.data ?? [];
  const [searchTerm, setSearchTerm] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [dateFilter, setDateFilter] = useState<string>('all')
  
  // Modal states
  const [viewModalOpen, setViewModalOpen] = useState(false)
  const [editModalOpen, setEditModalOpen] = useState(false)
  const [selectedChallan, setSelectedChallan] = useState<DeliveryChallan | null>(null)
  const [modalLoading, setModalLoading] = useState(false)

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
        queryClient.setQueryData<DeliveryChallan[]>(
          DASHBOARD_QUERY_KEYS.deliveryChallans,
          (current) => current?.filter((challan) => challan.id !== id),
        );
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

  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Delivery challans"
        description="Prepare and track customer deliveries."
        eyebrow="Fulfillment"
        actions={
          <Link
            href="/dashboard/delivery-challans/create"
            className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            <Plus className="h-4 w-4" />
            New delivery challan
          </Link>
        }
      />

      <DeliveryFilters
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        statusFilter={statusFilter}
        setStatusFilter={setStatusFilter}
        dateFilter={dateFilter}
        setDateFilter={setDateFilter}
      />

      <DashboardPanel
        title="Delivery register"
        description={`${filteredChallans.length} ${
          filteredChallans.length === 1 ? "record" : "records"
        }`}
        contentClassName="p-0"
      >
        {challansQuery.isLoading ? (
          <DashboardTableSkeleton label="delivery challans" rows={6} columns={6} />
        ) : challansQuery.error ? (
          <DashboardState
            icon={AlertCircle}
            title="Unable to load delivery challans"
            description={challansQuery.error.message}
            variant="error"
            action={
              <button
                type="button"
                onClick={() => void challansQuery.refetch()}
                className="inline-flex items-center gap-2 rounded-lg border border-line px-3 py-2 text-sm font-medium text-text hover:bg-canvas"
              >
                <RotateCw className="h-4 w-4" />
                Retry
              </button>
            }
          />
        ) : (
          <DeliveryTable
            challans={filteredChallans}
            onView={handleView}
            onEdit={handleEdit}
            onDelete={handleDelete}
            searchTerm={searchTerm}
            statusFilter={statusFilter}
            dateFilter={dateFilter}
          />
        )}
      </DashboardPanel>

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
      />
    </DashboardPage>
  )
}