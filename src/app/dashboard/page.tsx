"use client";

import { useQuery } from "@tanstack/react-query";
import { useQuotations } from "@/hooks/useQuotation";
import { StatsGrid } from "./components/stats/StatsGrid";
import { QuotationsSection } from "./components/quotations/QuotationsSection";
import { ProductsList } from "./components/products/ProductsList";
import { ClientsList } from "./components/clients/ClientsList";
import { QuotationTrend } from "@/components/dashboard/charts/quotation-trend";
import { StatusDonut } from "@/components/dashboard/charts/status-donut";
import { AttentionStrip } from "@/components/dashboard/attention-strip";
import { TopClients } from "@/components/dashboard/charts/top-clients";
import { StockByCategory } from "@/components/dashboard/charts/stock-by-category";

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

async function fetchJson<T>(url: string, label: string): Promise<T> {
  try {
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Failed to fetch ${label}`);
    return await res.json();
  } catch (err) {
    console.error(`Failed to fetch ${label}:`, err);
    throw err;
  }
}

export default function DashboardPage() {
  const { quotations, loading } = useQuotations();

  const { data: products = [], isPending: loadingProducts } = useQuery({
    queryKey: ["products"],
    queryFn: () => fetchJson<Product[]>("/api/products/create", "products"),
  });
  const { data: clients = [], isPending: loadingClients } = useQuery({
    queryKey: ["clients"],
    queryFn: () => fetchJson<Client[]>("/api/clients", "clients"),
  });
  const { data: purchaseOrders = [], isPending: loadingPurchaseOrders } =
    useQuery({
      queryKey: ["purchase-orders"],
      queryFn: () =>
        fetchJson<PurchaseOrder[]>("/api/purchase-orders", "purchase orders"),
    });
  // Calculate statistics
  const approvedQuotes = quotations.filter(
    (q) => q.status === "approved",
  ).length;
  const pendingQuotes = quotations.filter(
    (q) => q.status !== "approved",
  ).length;
  const inStockProducts = products.filter((p) => p.inStock).length;
  // const outOfStockProducts = products.filter((p) => !p.inStock).length;

  return (
    <div className="md:p-2">
      <div className="mx-auto w-full max-w-[1600px] space-y-6">
        {/* Page header */}
        <header className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="font-sans text-2xl font-semibold text-text">
            Dashboard
          </h1>
          <p className="text-sm text-muted" suppressHydrationWarning>
            {new Date().toLocaleDateString("en-US", {
              weekday: "long",
              month: "long",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </header>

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
        {/* <QuickActionsBar /> */}

        {/* Analytics Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <QuotationTrend />
          </div>
          <StatusDonut />
        </div>

        {/* Needs attention */}
        <AttentionStrip />

        {/* Main Content Grid */}
        <div className="stagger stagger-late grid grid-cols-1 gap-6 xl:grid-cols-3">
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

        {/* Breakdown Row */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <TopClients />
          <StockByCategory />
        </div>
      </div>
    </div>
  );
}
