"use client";

import { useEffect, useState } from "react";
import { FileText, Clock } from "lucide-react";
import POForm from "../_components/POForm";

type Client = {
  id: string;
  clientName: string;
  contactPerson?: string;
  email?: string;
  phone?: string;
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
  const [clients, setClients] = useState<Client[]>([]);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>([]);
  const [isLoadingData, setIsLoadingData] = useState(true);
  const [,setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setIsLoadingData(true);
        const [clientsRes, poRes] = await Promise.all([
          fetch("/api/clients", { cache: "no-store" }),
          fetch("/api/purchase-orders"),
        ]);

        if (clientsRes.ok) setClients(await clientsRes.json());
        else setError("Failed to fetch clients");

        if (poRes.ok) setPurchaseOrders(await poRes.json());
        else setError((e) => e || "Failed to fetch purchase orders");
      } catch {
        setError("Failed to load data");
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
          <p className="mt-4 text-slate-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="mx-auto max-w-7xl space-y-4">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 p-8 text-white shadow-2xl">
          <div className="relative z-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-white/20 p-3 backdrop-blur-sm">
                    <FileText className="h-8 w-8" />
                  </div>
                  <div>
                    <h1 className="text-3xl font-bold">Add Purchase Orders</h1>
                    <p className="text-blue-100">
                      Create and manage purchase orders
                    </p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                <div className="rounded-xl bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/20">
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4" />
                    <span>Total: {purchaseOrders.length}</span>
                  </div>
                </div>
                <div className="rounded-xl bg-white/10 backdrop-blur-sm px-4 py-2 border border-white/20">
                  <div className="flex items-center gap-2 text-sm">
                    <Clock className="h-4 w-4" />
                    <span>
                      Pending:{" "}
                      {
                        purchaseOrders.filter((po) => po.status === "PENDING")
                          .length
                      }
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-white/10 backdrop-blur-3xl" />
          <div className="absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-indigo-400/20 backdrop-blur-3xl" />
        </div>

        <div className="w-full gap-8">
          <div className="lg:col-span-2">
            <div className="rounded-2xl bg-white p-8 shadow-lg border border-slate-200">
             

              <POForm
                clients={clients}
                onCreated={(po) => {
                  const client = clients.find(c => c.id === po.clientId);
                  if (!client) return;
                  setPurchaseOrders((prev) => [{...po, client, poDate: new Date(po.poDate).toISOString(), createdAt: new Date(po.createdAt).toISOString(), status: po.status as "PENDING" | "APPROVED" | "REJECTED" | "COMPLETED"}, ...prev]);
                }}
              />
            </div>
          </div>

        
        </div>

      </div>
    </div>
  );
}

