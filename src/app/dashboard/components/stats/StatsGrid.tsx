import { FileText, Package, Users, ShoppingCart } from "lucide-react";
import { StatsCard } from "./StatsCard";
import { KpiSparkline } from "@/components/dashboard/charts/sparkline";

interface MetricsGridProps {
  quotationsCount: number;
  approvedQuotes: number;
  pendingQuotes: number;
  productsCount: number;
  inStockProducts: number;
  clientsCount: number;
  purchaseOrdersCount: number;
  loadingQuotations: boolean;
  loadingProducts: boolean;
  loadingClients: boolean;
  loadingPurchaseOrders: boolean;
}

export function StatsGrid(props: MetricsGridProps) {
  return (
    <div className="stagger grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
      <StatsCard
        title="Total Quotations"
        value={props.quotationsCount}
        icon={FileText}
        variant="primary"
        topAccent="border-brand"
        footer={<KpiSparkline series="quotations" />}
        subtitle={
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-md bg-success-soft px-2 py-1 text-xs font-medium text-success">
              {props.approvedQuotes} approved
            </span>
            <span className="rounded-md bg-warning-soft px-2 py-1 text-xs font-medium text-warning">
              {props.pendingQuotes} pending
            </span>
          </div>
        }
        quickAction={{
          href: "/dashboard/quotations/create-quotation",
          label: "Create quotation",
        }}
      />

      <StatsCard
        title="Products"
        value={props.productsCount}
        icon={Package}
        variant="primary"
        topAccent="border-slate-700"
        subtitle={
          <span className="inline-flex rounded-md bg-success-soft px-2 py-1 text-xs font-medium text-success">
            {props.inStockProducts} in stock
          </span>
        }
        quickAction={{
          href: "/dashboard/products",
          label: "Add product",
        }}
      />

      <StatsCard
        title="Active Clients"
        value={props.clientsCount}
        icon={Users}
        variant="primary"
        topAccent="border-indigo-500"
        subtitle="Growing customer base"
        loading={props.loadingClients}
        quickAction={{
          href: "/dashboard/clients",
          label: "Add client",
        }}
      />

      <StatsCard
        title="Purchase Orders"
        value={props.purchaseOrdersCount}
        icon={ShoppingCart}
        variant="primary"
        topAccent="border-amber-500"
        footer={<KpiSparkline series="purchaseOrders" color="#F59E0B" />}
        subtitle="Active orders"
        loading={props.loadingPurchaseOrders}
        quickAction={{
          href: "/dashboard/purchase-orders",
          label: "Add purchase order",
        }}
      />
    </div>
  );
}
