"use client";

import { useQueryClient } from "@tanstack/react-query";
import { FileText, Clock } from "lucide-react";
import POForm from "../_components/POForm";
import {
  DASHBOARD_QUERY_KEYS,
  useDashboardClients,
  useDashboardPurchaseOrders,
} from "@/hooks/useDashboardResources";
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
  DashboardState,
  DashboardTableSkeleton,
} from "../../components/common/DashboardPrimitives";

type Client = {
  id: string;
  clientName: string;
  contactPerson?: string | null;
  email?: string | null;
  phone?: string | null;
};
type Quotation = {
  id: string;
  quoteNo: string;
  grandTotal?: number;
  createdAt: string;
};
type Attachment = { id: string; url: string };
type PurchaseOrder = {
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
};

export default function PurchaseOrdersPage() {
  const queryClient = useQueryClient();
  const clientsQuery = useDashboardClients();
  const purchaseOrdersQuery = useDashboardPurchaseOrders<PurchaseOrder>();
  const clients = clientsQuery.data ?? [];
  const purchaseOrders = purchaseOrdersQuery.data ?? [];
  const error = clientsQuery.error ?? purchaseOrdersQuery.error;

  if (clientsQuery.isLoading || purchaseOrdersQuery.isLoading) {
    return (
      <DashboardPage>
        <DashboardTableSkeleton label="purchase order data" rows={5} columns={4} />
      </DashboardPage>
    );
  }

  if (error) {
    return (
      <DashboardPage>
        <DashboardState
          icon={FileText}
          title="Unable to load purchase order data"
          description={error.message}
          variant="error"
          action={
            <button
              type="button"
              onClick={() => {
                void clientsQuery.refetch();
                void purchaseOrdersQuery.refetch();
              }}
              className="rounded-lg border border-line px-4 py-2 text-sm font-medium text-text hover:bg-canvas"
            >
              Retry
            </button>
          }
        />
      </DashboardPage>
    );
  }

  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Create purchase order"
        description="Create a procurement record and link it to a client or quotation."
        eyebrow="Procurement"
        actions={
          <div className="flex items-center gap-2">
            <div className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-muted">
              <FileText className="mr-2 inline h-4 w-4 text-brand" />
              Total:{" "}
              <span className="font-semibold text-text">
                {purchaseOrders.length}
              </span>
            </div>
            <div className="rounded-lg border border-line bg-surface px-3 py-2 text-sm text-muted">
              <Clock className="mr-2 inline h-4 w-4 text-brand" />
              Pending:{" "}
              <span className="font-semibold text-text">
                {purchaseOrders.filter((po) => po.status === "PENDING").length}
              </span>
            </div>
          </div>
        }
      />
      <DashboardPanel contentClassName="p-5 sm:p-8">
        <POForm
          clients={clients}
          onCreated={(po) => {
            const client = clients.find((c) => c.id === po.clientId);
            if (!client) return;
            const createdOrder: PurchaseOrder = {
              ...po,
              client,
              poDate: new Date(po.poDate).toISOString(),
              createdAt: new Date(po.createdAt).toISOString(),
              status: po.status as PurchaseOrder["status"],
            };
            queryClient.setQueryData<PurchaseOrder[]>(
              DASHBOARD_QUERY_KEYS.purchaseOrders,
              (current) => [createdOrder, ...(current ?? [])],
            );
          }}
        />
      </DashboardPanel>
    </DashboardPage>
  );
}
