"use client";

import { useEffect, useState } from "react";
import { useQuotations } from "@/hooks/useQuotation";
import { StatsGrid } from "./components/stats/StatsGrid";
import { QuickActionsBar } from "./components/quick-actions/QuickActionsGrid";
import { QuotationsSection } from "./components/quotations/QuotationsSection";
import { ProductsList } from "./components/products/ProductsList";
import { ClientsList } from "./components/clients/ClientsList";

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

interface Client {
  id: string;
  clientName: string;
  email?: string | null;
  city?: string | null;
  country?: string | null;
  phone?: string | null;
  address?: string | null;
}


interface PurchaseOrder {
  id: string;
  // Add other purchase order fields as needed
}

export default function DashboardPage() {
  const { quotations, loading } = useQuotations();
  const [products, setProducts] = useState<Product[]>([]);
  const [clients, setClients] = useState<Client[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(false);
  const [loadingClients, setLoadingClients] = useState(false);
  const [loadingPurchaseOrders, setLoadingPurchaseOrders] = useState(false);

  // Fetch Products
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

  // Fetch Clients
  const fetchClients = async () => {
    setLoadingClients(true);
    try {
      const res = await fetch("/api/clients");
      if (!res.ok) throw new Error("Failed to fetch clients");
      const data: Client[] = await res.json();
      setClients(data);
    } catch (err) {
      console.error("Failed to fetch clients:", err);
    } finally {
      setLoadingClients(false);
    }
  };

  // Fetch Purchase Orders
  const fetchPurchaseOrders = async () => {
    setLoadingPurchaseOrders(true);
    try {
      const res = await fetch("/api/purchase-orders");
      if (!res.ok) throw new Error("Failed to fetch purchase orders");
      const data: PurchaseOrder[] = await res.json();
      setPurchaseOrders(data);
    } catch (err) {
      console.error("Failed to fetch purchase orders:", err);
    } finally {
      setLoadingPurchaseOrders(false);
    }
  };

  // Fetch all data on mount
  useEffect(() => {
    fetchProducts();
    fetchClients();
    fetchPurchaseOrders();
  }, []);

  // Calculate statistics
  const approvedQuotes = quotations.filter(
    (q) => q.status === "approved"
  ).length;
  const pendingQuotes = quotations.filter(
    (q) => q.status !== "approved"
  ).length;
  const inStockProducts = products.filter((p) => p.inStock).length;
  // const outOfStockProducts = products.filter((p) => !p.inStock).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">
              Dashboard Overview
            </h1>
            <p className="text-gray-600 mt-1">
              Welcome back, 👋 Here’s your business snapshot for today.
            </p>
          </div>

         
        </div>

        {/* Statistics Grid */}
        <StatsGrid
          quotationsCount={quotations.length}
          approvedQuotes={approvedQuotes}
          pendingQuotes={pendingQuotes}
          productsCount={products.length}
          inStockProducts={inStockProducts}
          clientsCount={clients.length}
          purchaseOrdersCount={purchaseOrders.length}
          loadingQuotations={loading}
          loadingProducts={loadingProducts}
          loadingClients={loadingClients}
          loadingPurchaseOrders={loadingPurchaseOrders}
        />

        {/* Quick Actions */}
        <QuickActionsBar />

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Recent Quotations - Takes 2/3 width on large screens */}
          <div className="xl:col-span-2">
            <QuotationsSection quotations={quotations} loading={loading} />
          </div>

          {/* Right Sidebar - Takes 1/3 width on large screens */}
          <div className="space-y-6">
            <ProductsList
              products={products}
              loading={loadingProducts}
              maxItems={4}
            />

            <ClientsList
              clients={clients}
              loading={loadingClients}
              maxItems={4}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
