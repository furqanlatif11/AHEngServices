"use client";

import { useEffect, useState, useMemo } from "react";
import {
  FileText,
  Clock,
  Plus,
  Filter,
  Calendar,
  TrendingUp,
  DollarSign,
  Calculator,
  BarChart3,
  ChevronDown,
  RefreshCw,
  Download,
  Eye,
  Users,
  CheckCircle,
  AlertCircle,
  XCircle,
} from "lucide-react";
import POTable from "./_components/POTable"; // Assuming this is the correct path
import Link from "next/link";

// Types
interface Client {
  id: string;
  clientName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
}

interface Quotation {
  id: string;
  quoteNo: string;
  grandTotal?: number;
  createdAt: string;
}

interface Attachment {
  id: string;
  url: string;
}

interface PurchaseOrder {
  id: string;
  poNumber: string;
  poDate: string;
  client: Client;
  referenceQuote?: Quotation | null;
  subTotal: number;
  gst: number;
  grandTotal: number;
  status: "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED";
  attachments?: Attachment[];
  createdAt: string;
  description?: string;
  deliveryDate?: string;
}

// Enhanced Summary Cards Component
interface SummaryCardsProps {
  purchaseOrders: PurchaseOrder[];
  filteredOrders: PurchaseOrder[];
  selectedYear: string;
  selectedMonth: string;
}

function EnhancedSummaryCards({
  purchaseOrders,
  filteredOrders,
  selectedYear,
  selectedMonth,
}: SummaryCardsProps) {
  const analytics = useMemo(() => {
    const orders = filteredOrders;

    // Calculate subtotal and GST amount for each PO
    const subTotal = orders.reduce((sum, po) => sum + po.subTotal, 0);
    const totalGST = orders.reduce(
      (sum, po) => sum + (po.subTotal * po.gst) / 100,
      0
    );

    // Total = subtotal + gst
    const totalAmount = subTotal + totalGST;

    const avgOrderValue = orders.length > 0 ? totalAmount / orders.length : 0;

    const statusCounts = {
      PENDING: orders.filter((po) => po.status === "PENDING").length,
      APPROVED: orders.filter((po) => po.status === "APPROVED").length,
      COMPLETED: orders.filter((po) => po.status === "COMPLETED").length,
      REJECTED: orders.filter((po) => po.status === "REJECTED").length,
    };

    const uniqueClients = new Set(orders.map((po) => po.client.id)).size;

    return {
      totalAmount,
      totalGST,
      avgOrderValue,
      statusCounts,
      uniqueClients,
      subTotal,
    };
  }, [filteredOrders]);

  const cards = [
    {
      title: "Total Orders",
      value: filteredOrders.length,
      total: purchaseOrders.length,
      icon: FileText,
      color: "blue" as const,
      change:
        filteredOrders.length > 0
          ? `${filteredOrders.length} of ${purchaseOrders.length}`
          : "No orders",
    },
    {
      title: "Total Value (incl. GST)",
      value: pk(analytics.totalAmount),
      icon: DollarSign,
      color: "green" as const,
      change:
        analytics.avgOrderValue > 0
          ? `Avg: ${pk(analytics.avgOrderValue)}`
          : "No value",
    },
    {
      title: "Total GST",
      value: pk(analytics.totalGST),
      icon: Calculator,
      color: "purple" as const,
      change: `${(
        (analytics.totalGST / analytics.subTotal) * 100 || 0
      ).toFixed(1)}% of total`,
    },
    {
      title: "Active Clients",
      value: analytics.uniqueClients,
      icon: Users,
      color: "indigo" as const,
      change: `${analytics.uniqueClients} unique clients`,
    },
  ];

  const statusCards = [
    {
      title: "Pending",
      value: analytics.statusCounts.PENDING,
      icon: Clock,
      color: "yellow" as const,
    },
    {
      title: "Approved",
      value: analytics.statusCounts.APPROVED,
      icon: CheckCircle,
      color: "green" as const,
    },
    {
      title: "Completed",
      value: analytics.statusCounts.COMPLETED,
      icon: CheckCircle,
      color: "blue" as const,
    },
    {
      title: "Rejected",
      value: analytics.statusCounts.REJECTED,
      icon: XCircle,
      color: "red" as const,
    },
  ];

  return (
    <div className="space-y-6">
      {/* Filter Info */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-4 border border-blue-200">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-100 rounded-lg">
              <Filter className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <h3 className="font-semibold text-blue-900">Current Filter</h3>
              <p className="text-sm text-blue-700">
                {selectedYear ? `Year: ${selectedYear}` : "All Years"}
                {selectedMonth &&
                  ` • Month: ${new Date(
                    2024,
                    parseInt(selectedMonth) - 1
                  ).toLocaleString("default", { month: "long" })}`}
              </p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-blue-900">
              {filteredOrders.length}
            </p>
            <p className="text-sm text-blue-600">Orders Found</p>
          </div>
        </div>
      </div>

      {/* Main Analytics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {cards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-slate-600 mb-1">
                  {card.title}
                </p>
                <p className="text-2xl font-bold text-slate-800 mb-2">
                  {card.value}
                </p>
                <p className="text-xs text-slate-500">{card.change}</p>
              </div>
              <div className={`p-3 rounded-xl bg-${card.color}-100`}>
                <card.icon className={`w-6 h-6 text-${card.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Status Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statusCards.map((card, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow-sm border border-slate-200 p-4"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600">
                  {card.title}
                </p>
                <p className="text-xl font-bold text-slate-800 mt-1">
                  {card.value}
                </p>
              </div>
              <div className={`p-2 rounded-lg bg-${card.color}-100`}>
                <card.icon className={`w-5 h-5 text-${card.color}-600`} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Enhanced Filters Component
interface FiltersComponentProps {
  purchaseOrders: PurchaseOrder[];
  selectedYear: string;
  setSelectedYear: (year: string) => void;
  selectedMonth: string;
  setSelectedMonth: (month: string) => void;
  selectedStatus: string;
  setSelectedStatus: (status: string) => void;
}

function FiltersComponent({
  purchaseOrders,
  selectedYear,
  setSelectedYear,
  selectedMonth,
  setSelectedMonth,
  selectedStatus,
  setSelectedStatus,
}: FiltersComponentProps) {
  const availableYears = useMemo(() => {
    const years = new Set<number>();
    purchaseOrders.forEach((po) => {
      years.add(new Date(po.poDate).getFullYear());
    });

    // Add current year and next few years if not present
    const currentYear = new Date().getFullYear();
    for (let i = 0; i < 3; i++) {
      years.add(currentYear + i);
    }

    return Array.from(years).sort((a, b) => b - a);
  }, [purchaseOrders]);

  const months = [
    { value: 1, label: "January" },
    { value: 2, label: "February" },
    { value: 3, label: "March" },
    { value: 4, label: "April" },
    { value: 5, label: "May" },
    { value: 6, label: "June" },
    { value: 7, label: "July" },
    { value: 8, label: "August" },
    { value: 9, label: "September" },
    { value: 10, label: "October" },
    { value: 11, label: "November" },
    { value: 12, label: "December" },
  ];

  const statuses = [
    { value: "", label: "All Statuses" },
    { value: "PENDING", label: "Pending" },
    { value: "APPROVED", label: "Approved" },
    { value: "COMPLETED", label: "Completed" },
    { value: "REJECTED", label: "Rejected" },
  ];

  const clearFilters = () => {
    setSelectedYear("");
    setSelectedMonth("");
    setSelectedStatus("");
  };

  const hasActiveFilters = selectedYear || selectedMonth || selectedStatus;

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <div className="flex flex-col lg:flex-row gap-4">
        <div className="flex items-center gap-3 flex-1">
          <div className="p-2 bg-slate-100 rounded-lg">
            <Filter className="w-5 h-5 text-slate-600" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-800">Filters</h3>
            <p className="text-sm text-slate-600">
              Filter orders by time period and status
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Year Filter */}
          <div className="relative">
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">All Years</option>
              {availableYears.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Month Filter */}
          <div className="relative">
            <select
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
              className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              disabled={!selectedYear}
            >
              <option value="">All Months</option>
              {months.map((month) => (
                <option key={month.value} value={month.value}>
                  {month.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="appearance-none bg-white border border-slate-300 rounded-lg px-4 py-2 pr-8 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              {statuses.map((status) => (
                <option key={status.value} value={status.value}>
                  {status.label}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
          </div>

          {/* Clear Filters */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors text-slate-700"
            >
              <RefreshCw className="w-4 h-4" />
              Clear
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

// Main Purchase Orders Page Component
export default function PurchaseOrdersPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [isLoadingData, setIsLoadingData] = useState<boolean>(true);
  const [error, setError] = useState<string>("");

  // Filter states
  const [selectedYear, setSelectedYear] = useState<string>("");
  const [selectedMonth, setSelectedMonth] = useState<string>("");
  const [selectedStatus, setSelectedStatus] = useState<string>("");

  // Filtered data
  const filteredOrders = useMemo(() => {
    return purchaseOrders.filter((po) => {
      const poDate = new Date(po.poDate);
      const poYear = poDate.getFullYear();
      const poMonth = poDate.getMonth() + 1;

      const yearMatch = !selectedYear || poYear === parseInt(selectedYear);
      const monthMatch = !selectedMonth || poMonth === parseInt(selectedMonth);
      const statusMatch = !selectedStatus || po.status === selectedStatus;

      return yearMatch && monthMatch && statusMatch;
    });
  }, [purchaseOrders, selectedYear, selectedMonth, selectedStatus]);

  // Handlers for table actions
  const handleDeletePO = async (id: string) => {
    try {
      const response = await fetch(`/api/purchase-orders/${id}`, {
        method: "DELETE",
      });

      if (response.ok) {
        setPurchaseOrders((prev) => prev.filter((po) => po.id !== id));
      }
    } catch (err) {
      setError("Error deleting purchase order");
    }
  };

  const handleUpdatePO = (po: PurchaseOrder) => {
    // Navigate to edit page or open edit modal
    // This would typically use router.push() in Next.js
    console.log("Edit PO:", po.id);
  };

  useEffect(() => {
    (async () => {
      try {
        setIsLoadingData(true);
        const [clientsRes, poRes] = await Promise.all([
          fetch("/api/clients", { cache: "no-store" }),
          fetch("/api/purchase-orders"),
        ]);

        if (clientsRes.ok) {
          const clientsData: Client[] = await clientsRes.json();
          setClients(clientsData);
        } else {
          setError("Failed to fetch clients");
        }

        if (poRes.ok) {
          const poData: PurchaseOrder[] = await poRes.json();
          setPurchaseOrders(poData);
        } else {
          setError("Failed to fetch purchase orders");
        }
      } catch (err) {
        const errorMessage =
          err instanceof Error ? err.message : "Failed to load data";
        setError(errorMessage);
      } finally {
        setIsLoadingData(false);
      }
    })();
  }, []);

  if (isLoadingData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-blue-600 border-t-transparent mx-auto"></div>
          <p className="mt-4 text-slate-600">Loading purchase orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <p className="text-red-600 font-medium">{error}</p>
          <button
            onClick={() => window.location.reload()}
            className="mt-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl space-y-6 ">
        {/* Enhanced Header */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl">
          <div className="relative z-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
                    <FileText className="h-8 w-8" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">
                      Purchase Orders Dashboard
                    </h1>
                    <p className="text-blue-100">
                      Comprehensive analytics and management
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/dashboard/purchase-orders/create"
                  className="flex items-center  gap-2 bg-white/10 backdrop-blur-sm w-full px-10 py-2 border border-white/20 rounded-md hover:bg-white/20 transition-colors"
                >
                  <Plus className="h-4 w-4" />
                  New PO
                </Link>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 backdrop-blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-indigo-400/20 backdrop-blur-3xl" />
        </div>

        {/* Filters */}
        <FiltersComponent
          purchaseOrders={purchaseOrders}
          selectedYear={selectedYear}
          setSelectedYear={setSelectedYear}
          selectedMonth={selectedMonth}
          setSelectedMonth={setSelectedMonth}
          selectedStatus={selectedStatus}
          setSelectedStatus={setSelectedStatus}
        />

        {/* Enhanced Analytics Cards */}
        <EnhancedSummaryCards
          purchaseOrders={purchaseOrders}
          filteredOrders={filteredOrders}
          selectedYear={selectedYear}
          selectedMonth={selectedMonth}
        />

        {/* Recent Orders Preview */}
        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-blue-100 rounded-lg">
                <BarChart3 className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-800">
                  Recent Purchase Orders
                </h3>
                <p className="text-sm text-slate-600">
                  Latest orders from filtered results
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            {filteredOrders.slice(0, 5).map((po) => {
              const gstAmount = (po.subTotal * po.gst) / 100;

              return (
                <div
                  key={po.id}
                  className="p-4 bg-white rounded-xl border border-slate-200 shadow-sm hover:shadow-md transition-shadow"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-100 rounded-lg">
                        <FileText className="w-5 h-5 text-blue-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {po.poNumber}
                        </p>
                        <p className="text-xs text-slate-500">
                          {po.client.clientName} •{" "}
                          {new Date(po.poDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusStyle(
                        po.status
                      )}`}
                    >
                      {po.status}
                    </span>
                  </div>

                  {/* Amounts */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
                    <div className="flex flex-col">
                      <span className="text-slate-500">Subtotal</span>
                      <span className="font-medium text-slate-800">
                        {pk(po.subTotal)}
                      </span>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-slate-500">GST %</span>
                      <span className="font-medium text-slate-800">
                        {po.gst}%
                      </span>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-slate-500">GST Amount</span>
                      <span className="font-medium text-slate-800">
                        {pk(gstAmount)}
                      </span>
                    </div>

                    <div className="flex flex-col">
                      <span className="text-slate-500">Grand Total</span>
                      <span className="font-bold text-green-600">
                        {pk(po.grandTotal)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredOrders.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
                <p className="font-medium text-lg mb-2">
                  No purchase orders found
                </p>
                <p className="text-sm">
                  {selectedYear || selectedMonth || selectedStatus
                    ? "Try adjusting your filters or create a new purchase order"
                    : "Create your first purchase order to get started"}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Enhanced PO Table */}
        {filteredOrders.length > 0 ? (
          <POTable
            purchaseOrders={filteredOrders}
            onDeleted={handleDeletePO}
            onUpdated={handleUpdatePO}
          />
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-12 text-center">
            <FileText className="w-16 h-16 text-slate-300 mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-slate-800 mb-2">
              No Purchase Orders
            </h3>
            <p className="text-slate-600 mb-4">
              {selectedYear || selectedMonth || selectedStatus
                ? "No orders match your current filters"
                : "Get started by creating your first purchase order"}
            </p>
            <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors mx-auto">
              <Plus className="w-4 h-4" />
              Create Purchase Order
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// Helper functions
function pk(n: number): string {
  return new Intl.NumberFormat("en-PK", {
    style: "currency",
    currency: "PKR",
    maximumFractionDigits: 0,
  }).format(n);
}

function getStatusStyle(status: string): string {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-800 border-yellow-200";
    case "APPROVED":
      return "bg-green-100 text-green-800 border-green-200";
    case "COMPLETED":
      return "bg-blue-100 text-blue-800 border-blue-200";
    case "REJECTED":
      return "bg-red-100 text-red-800 border-red-200";
    default:
      return "bg-gray-100 text-gray-800 border-gray-200";
  }
}
