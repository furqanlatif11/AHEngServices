import { FileText, Package, Users, ShoppingCart } from "lucide-react";
import { StatsCard } from "./StatsCard";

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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="Total Quotations"
        value={props.quotationsCount}
        icon={FileText}
        variant="primary"
        subtitle={`${props.approvedQuotes} approved • ${props.pendingQuotes} pending`}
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
        subtitle={`${props.inStockProducts} in stock`}
        quickAction={{
          href: "/dashboard/products/create",
          label: "Add product",
        }}
      />

      <StatsCard
        title="Active Clients"
        value={props.clientsCount}
        icon={Users}
        variant="primary"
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
