"use client";

import { useEffect, useState } from "react";
import { useQuotations } from "@/hooks/useQuotation";
import { Client } from "@/types/clients";
import Link from "next/link";
import {
  CalendarDays,
  Copy,
  Eye,
  EyeOff,
  CheckCircle,
  FileSpreadsheet,
  Box,
  UserCheck,
  TrendingUp,
  Users,
  Package,
  FileText,
  Search,
  MoreVertical,
  ChevronRight,
  AlertCircle,
  CheckCircle2,
  Clock,
  X
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  description?: string;
  supplier?: string;
  location?: string;
  condition?: string;
  inStock: boolean;
}

// Enhanced Skeleton Components
const QuotationSkeleton = () => (
  <div className="bg-white border border-gray-100 rounded-2xl p-6 animate-pulse">
    <div className="flex items-center justify-between mb-4">
      <div className="h-5 bg-gray-200 rounded-lg w-32"></div>
      <div className="h-8 w-8 bg-gray-200 rounded-lg"></div>
    </div>
    <div className="flex justify-between items-center mb-3">
      <div className="h-7 bg-gray-200 rounded-lg w-28"></div>
      <div className="h-6 w-6 bg-gray-200 rounded-full"></div>
    </div>
    <div className="h-4 bg-gray-200 rounded w-16 mb-4"></div>
    <div className="flex justify-between items-center">
      <div className="h-4 bg-gray-200 rounded w-24"></div>
      <div className="h-4 bg-gray-200 rounded w-20"></div>
    </div>
  </div>
);

const ProductSkeleton = () => (
  <div className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl animate-pulse">
    <div className="flex items-center gap-3">
      <div className="w-10 h-10 bg-gray-200 rounded-xl"></div>
      <div>
        <div className="h-4 bg-gray-200 rounded w-28 mb-1"></div>
        <div className="h-3 bg-gray-200 rounded w-20"></div>
      </div>
    </div>
    <div className="h-4 bg-gray-200 rounded w-16"></div>
  </div>
);

const ClientSkeleton = () => (
  <div className="flex items-center gap-4 p-4 bg-white rounded-2xl border border-gray-100 animate-pulse">
    <div className="w-12 h-12 bg-gray-200 rounded-full"></div>
    <div className="flex-1 min-w-0">
      <div className="h-4 bg-gray-200 rounded w-32 mb-2"></div>
      <div className="h-3 bg-gray-200 rounded w-24"></div>
    </div>
    <div className="hidden sm:block">
      <div className="h-3 bg-gray-200 rounded w-20"></div>
    </div>
  </div>
);

export default function DashboardPage() {
  const { quotations, loading } = useQuotations();
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<Client[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingPurchaseOrders, setLoadingPurchaseOrders] = useState(false);


  // Enhanced UI states
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [hiddenPrices, setHiddenPrices] = useState<Record<string, boolean>>({});
  const [timeFilter, setTimeFilter] = useState<'all' | 'today' | 'week' | 'month'>('all');
  const [searchTerm, setSearchTerm] = useState('');

  // Copy handler
  const handleCopy = (quoteNo: string) => {
    navigator.clipboard.writeText(quoteNo);
    setCopiedId(quoteNo);
    setTimeout(() => setCopiedId(null), 2000);
  };

  useEffect(() => {
    if (quotations.length > 0) {
      const initialState: Record<string, boolean> = {};
      quotations.forEach((q) => {
        initialState[q.quoteNo] = true;
      });
      setHiddenPrices(initialState);
    }
  }, [quotations]);

  const togglePrice = (quoteNo: string) => {
    setHiddenPrices((prev) => ({
      ...prev,
      [quoteNo]: !prev[quoteNo],
    }));
  };

  // Fetch functions
  const fetchProducts = async () => {
    setLoadingProducts(true);
    try {
      const res = await fetch("/api/products/create");
      if (!res.ok) throw new Error("Failed to fetch products");
      const data = await res.json();
      setProducts(data);
    } catch (err) {
      console.error("Failed to fetch products:", err);
    } finally {
      setLoadingProducts(false);
    }
  };

  const fetchClients = async () => {
    setLoadingClients(true);
    try {
      const res = await fetch("/api/clients");
      if (!res.ok) throw new Error("Failed to fetch clients");
      const data: Client[] = await res.json();
      setClients(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingClients(false);
    }
  };

    const fetchPurchaseOrders = async () => {
    setLoadingPurchaseOrders(true);
    try {
      const res = await fetch("/api/purchase-orders");
      if (!res.ok) throw new Error("Failed to fetch purchase orders");
      const data: Client[] = await res.json();
      setPurchaseOrders(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingClients(false);
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchClients();
    fetchPurchaseOrders();
  }, []);

  // Enhanced calculations
  // const totalRevenue = quotations.reduce((sum, q) => sum + (q.grandTotal || 0), 0);
  const approvedQuotes = quotations.filter(q => q.status === 'approved').length;
  const pendingQuotes = quotations.filter(q => q.status !== 'approved').length;
  const inStockProducts = products.filter(p => p.inStock).length;
  const outOfStockProducts = products.filter(p => !p.inStock).length;

  // Filter quotations based on search and time
  const filteredQuotations = quotations.filter(q => {
    const matchesSearch = q.quoteTo.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         q.quoteNo.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;
    
    if (timeFilter === 'all') return true;
    
    const quoteDate = new Date(q.createdAt);
    const now = new Date();
    
    switch (timeFilter) {
      case 'today':
        return quoteDate.toDateString() === now.toDateString();
      case 'week':
        const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
        return quoteDate >= weekAgo;
      case 'month':
        const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        return quoteDate >= monthAgo;
      default:
        return true;
    }
  });

  const getStatusIcon = (status: string) => {
    switch (status?.toLowerCase()) {
      case 'approved':
        return <CheckCircle2 size={16} className="text-green-500" />;
      case 'pending':
        return <Clock size={16} className="text-yellow-500" />;
      case 'rejected':
        return <X size={16} className="text-red-500" />;
      default:
        return <AlertCircle size={16} className="text-gray-500" />;
    }
  };

  return (
    <div className="min-h-screen ">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Dashboard Overview</h1>
            <p className="text-gray-600 mt-1">Welcome back! Here&apos;s what&apos;s happening with your business today.</p>
          </div>
          {/* <div className="flex gap-3">
            <button className="px-4 py-2 text-sm bg-white border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors flex items-center gap-2">
              <Filter size={16} />
              Filter
            </button>
            <button className="px-4 py-2 text-sm bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors flex items-center gap-2">
              <Plus size={16} />
              Quick Add
            </button>
          </div> */}
        </div>

        {/* Enhanced Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Total Revenue */}
          {/* <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-white/20 rounded-xl">
                <DollarSign size={24} />
              </div>
              <TrendingUp size={20} className="text-green-200" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-green-100">Total Revenue</h3>
              <p className="text-2xl font-bold mt-1">
                PKR {totalRevenue.toLocaleString()}
              </p>
              <p className="text-xs text-green-200 mt-1">+12% from last month</p>
            </div>
          </div> */}

          {/* Quotations */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-white/20 rounded-xl">
                <FileText size={24} />
              </div>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                {approvedQuotes} approved
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-blue-100">Quotations</h3>
              <p className="text-5xl font-bold mt-1">{loading ? "..." : quotations.length}</p>
              <p className="text-xs text-blue-200 mt-1">{pendingQuotes} pending review</p>
            </div>
          </div>

          {/* Products */}
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-white/20 rounded-xl">
                <Package size={24} />
              </div>
              <span className="text-xs bg-white/20 px-2 py-1 rounded-full">
                {inStockProducts} in stock
              </span>
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-orange-100">Products</h3>
              <p className="text-5xl font-bold mt-1">{loadingProducts ? "..." : products.length}</p>
              <p className="text-xs text-orange-200 mt-1">{outOfStockProducts} out of stock</p>
            </div>
          </div>

          {/* Clients */}
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-white/20 rounded-xl">
                <Users size={24} />
              </div>
              <TrendingUp size={20} className="text-purple-200" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-purple-100">Active Clients</h3>
              <p className="text-5xl font-bold mt-1">{loadingClients ? "..." : clients.length}</p>
            </div>
          </div>

           {/* Purchase Orders */}
          <div className="bg-gradient-to-br from-blue-800 to-blue-900 rounded-2xl p-6 text-white shadow-lg hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between">
              <div className="p-3 bg-white/20 rounded-xl">
                <Users size={24} />
              </div>
              <TrendingUp size={20} className="text-purple-200" />
            </div>
            <div className="mt-4">
              <h3 className="text-sm font-medium text-purple-100">Purchase Orders</h3>
              <p className="text-5xl font-bold mt-1">{ loadingPurchaseOrders ? "..." : purchaseOrders.length}</p>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
          <h3 className="text-2xl font-semibold text-gray-900 mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Link href="/dashboard/quotations/create-quotation" 
                  className="flex flex-col items-center p-4 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors group">
              <div className="p-3 bg-blue-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <FileSpreadsheet size={20} />
              </div>
              <span className="text-base font-medium text-blue-900 mt-2">Create New Quote</span>
            </Link>
            <Link href="/dashboard/products" 
                  className="flex flex-col items-center p-4 rounded-xl bg-green-50 hover:bg-green-100 transition-colors group">
              <div className="p-3 bg-green-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <Box size={20} />
              </div>
              <span className="text-base font-medium text-green-900 mt-2">Add Product</span>
            </Link>
            <Link href="/dashboard/clients" 
                  className="flex flex-col items-center p-4 rounded-xl bg-purple-50 hover:bg-purple-100 transition-colors group">
              <div className="p-3 bg-purple-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <UserCheck size={20} />
              </div>
              <span className="text-base font-medium text-purple-900 mt-2">Add New Client</span>
            </Link>
            <Link href="/dashboard/quotations/all-quotations" 
                  className="flex flex-col items-center p-4 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
              <div className="p-3 bg-gray-600 rounded-xl text-white group-hover:scale-110 transition-transform">
                <MoreVertical size={20} />
              </div>
              <span className="text-base font-medium text-gray-900 mt-2">View All</span>
            </Link>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          
          {/* Recent Quotations - Wider */}
          <div className="xl:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-100 rounded-xl">
                    <FileSpreadsheet size={20} className="text-blue-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">Recent Quotations</h3>
                </div>
                <Link href="/dashboard/quotations/all-quotations" 
                      className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1">
                  View All <ChevronRight size={16} />
                </Link>
              </div>

              {/* Enhanced Search and Filter */}
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search size={16} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search quotations..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <select
                  value={timeFilter}
                  onChange={(e) => setTimeFilter(e.target.value as "today" | "week" | "month")}
                  className="px-3 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="all">All Time</option>
                  <option value="today">Today</option>
                  <option value="week">This Week</option>
                  <option value="month">This Month</option>
                </select>
              </div>
            </div>

            <div className="p-6">
              {loading ? (
                <div className="space-y-4">
                  {Array.from({ length: 3 }).map((_, index) => (
                    <QuotationSkeleton key={index} />
                  ))}
                </div>
              ) : filteredQuotations.length === 0 ? (
                <div className="text-center py-12">
                  <FileText size={48} className="text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">No quotations found matching your criteria.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredQuotations.slice(0, 6).map((q) => {
                    const priceHidden = hiddenPrices[q.quoteNo] || false;
                    const isCopied = copiedId === q.quoteNo;

                    return (
                      <div
                        key={q.quoteNo}
                        className="bg-gray-50/50 border border-gray-100 rounded-2xl p-6  shadow hover:shadow-md transition-all duration-200"
                      >
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center gap-3">
                            <div className="p-2 bg-blue-100 rounded-xl">
                              <FileText size={16} className="text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-gray-900">#{q.quoteNo}</h4>
                              <p className="text-sm text-gray-600">{q.quoteTo}</p>
                            </div>
                          </div>
                          <button
                            onClick={() => handleCopy(q.quoteNo)}
                            className="p-2 hover:bg-gray-100 rounded-xl transition-colors"
                          >
                            {isCopied ? (
                              <CheckCircle size={16} className="text-green-500" />
                            ) : (
                              <Copy size={16} className="text-gray-400" />
                            )}
                          </button>
                        </div>

                        <div className="flex items-center justify-between mb-4">
                          <div className="flex items-center gap-2">
                            {priceHidden ? (
                              <div className="px-3 py-1 bg-gray-100 rounded-lg text-gray-500 text-sm">
                                Price Hidden
                              </div>
                            ) : (
                              <div className="px-3 py-1 bg-green-100 rounded-lg">
                                <span className="text-green-700 font-semibold">
                                  PKR {(q.grandTotal || 0).toLocaleString()}
                                </span>
                              </div>
                            )}
                            <button
                              onClick={() => togglePrice(q.quoteNo)}
                              className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
                            >
                              {priceHidden ? <Eye size={16} /> : <EyeOff size={16} />}
                            </button>
                          </div>
                          
                          <div className="flex items-center gap-2">
                            {getStatusIcon(q.status)}
                            <span className={`px-2 py-1 rounded-lg text-xs font-medium ${
                              q.status?.toLowerCase() === 'approved'
                                ? 'bg-green-100 text-green-700'
                                : q.status?.toLowerCase() === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-gray-100 text-gray-700'
                            }`}>
                              {q.status || 'Pending'}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <CalendarDays size={14} />
                            {new Date(q.createdAt).toLocaleDateString('en-US', {
                              month: 'short',
                              day: 'numeric',
                              year: 'numeric'
                            })}
                          </div>
                          {/* <button className="text-blue-600 hover:text-blue-700 font-medium">
                            View Details
                          </button> */}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="space-y-6">
            
            {/* Recent Products */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-100 rounded-xl">
                      <Box size={20} className="text-green-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Latest Products</h3>
                  </div>
                  <Link href="/dashboard/products" 
                        className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1">
                    View All <ChevronRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="p-6">
                {loadingProducts ? (
                  <div className="space-y-3">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <ProductSkeleton key={index} />
                    ))}
                  </div>
                ) : products.length === 0 ? (
                  <div className="text-center py-8">
                    <Box size={32} className="text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">No products found.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {products.slice(0, 4).map((p) => (
                      <div
                        key={p.id}
                        className="flex justify-between items-center p-4 bg-gray-50/50 rounded-xl hover:bg-gray-100/50 transition-colors"
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-white text-sm font-medium ${
                            p.inStock ? 'bg-green-500' : 'bg-red-500'
                          }`}>
                            {p.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <p className="font-medium text-gray-900 text-sm">{p.name}</p>
                            <p className="text-xs text-gray-500">{p.category || 'Uncategorized'}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-semibold text-gray-900">
                            PKR {p.price.toLocaleString()}
                          </p>
                          <p className={`text-xs ${p.inStock ? 'text-green-600' : 'text-red-600'}`}>
                            {p.inStock ? 'In Stock' : 'Out of Stock'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Recent Clients */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
              <div className="p-6 border-b border-gray-100">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-purple-100 rounded-xl">
                      <UserCheck size={20} className="text-purple-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Recent Clients</h3>
                  </div>
                  <Link href="/dashboard/clients" 
                        className="text-sm text-purple-600 hover:text-purple-700 flex items-center gap-1">
                    View All <ChevronRight size={14} />
                  </Link>
                </div>
              </div>

              <div className="p-6">
                {loadingClients ? (
                  <div className="space-y-4">
                    {Array.from({ length: 4 }).map((_, index) => (
                      <ClientSkeleton key={index} />
                    ))}
                  </div>
                ) : clients.length === 0 ? (
                  <div className="text-center py-8">
                    <Users size={32} className="text-gray-300 mx-auto mb-3" />
                    <p className="text-gray-500 text-sm">No clients found.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {clients.slice(0, 4).map((c) => (
                      <div
                        key={c.id}
                        className="flex items-center gap-4 p-4 bg-gray-50/50 rounded-2xl hover:bg-gray-100/50 transition-colors"
                      >
                        <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-br from-purple-500 to-purple-600 text-white font-bold text-sm shadow-sm">
                          {c.clientName
                            .split(" ")
                            .map((n) => n[0])
                            .join("")
                            .toUpperCase()
                            .slice(0, 2)}
                        </div>

                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-gray-900 truncate">
                            {c.clientName}
                          </p>
                          <p className="text-xs text-gray-500">
                            {c.city}, {c.country}
                          </p>
                          <p className="text-xs text-gray-400 truncate mt-1">
                            {c.email || 'No email provided'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}