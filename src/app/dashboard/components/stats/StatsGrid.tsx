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
        colorScheme="blue"
        trend={{ value: 12, isPositive: true }}
        subtitle={`${props.approvedQuotes} approved • ${props.pendingQuotes} pending`}
        loading={props.loadingQuotations}
      />
      
      <StatsCard
        title="Products"
        value={props.productsCount}
        icon={Package}
        colorScheme="green"
        trend={{ value: 8, isPositive: true }}
        subtitle={`${props.inStockProducts} in stock`}
        loading={props.loadingProducts}
      />
      
      <StatsCard
        title="Active Clients"
        value={props.clientsCount}
        icon={Users}
        colorScheme="purple"
        trend={{ value: 15, isPositive: true }}
        subtitle="Growing customer base"
        loading={props.loadingClients}
      />
      
      <StatsCard
        title="Purchase Orders"
        value={props.purchaseOrdersCount}
        icon={ShoppingCart}
        colorScheme="indigo"
        trend={{ value: 5, isPositive: true }}
        subtitle="Active orders"
        loading={props.loadingPurchaseOrders}
      />
    </div>
  );
}