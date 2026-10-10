"use client";
import { useState, useEffect } from "react";
import ClientList from "./components/clientList";
import ClientForm from "./components/clientForm";
import { Client } from "@/types/clients";
import ClientSearch from "./components/clientSearch";
import { toast } from "react-hot-toast";
import { Users } from "lucide-react";
import {
  DashboardPage,
  DashboardPageHeader,
  DashboardPanel,
  DashboardState,
} from "../components/common/DashboardPrimitives";
export default function ClientPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false); // add/edit form loading
  const [loadingClients, setLoadingClients] = useState(true); // fetching clients loading
  const [search, setSearch] = useState("");

  // Function to fetch clients
  const fetchClients = async () => {
    setLoadingClients(true);
    try {
      const res = await fetch("/api/clients");
      if (!res.ok) throw new Error("Failed to fetch clients");
      const data: Client[] = await res.json();
      setClients(data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch clients");
    } finally {
      setLoadingClients(false);
    }
  };

  useEffect(() => {
    fetchClients();
  }, []);

  const handleAdd = async (form: Omit<Client, "id">) => {
    setLoading(true);
    try {
      const res = await fetch("/api/clients", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Failed to add client");

      setClients((prev) => [data, ...prev]);
      toast.success("Client added successfully!");
      await fetchClients(); // REFRESH client list
      setOpen(false);
    } catch (error: unknown) {
      if (error instanceof Error) {
        console.error(error);
        toast.error(error.message);
      } else {
        toast.error("Failed to add client");
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredClients = clients.filter((c) =>
    [c.clientName, c.email, c.phone, c.city, c.country]
      .filter(Boolean)
      .some((field) => field?.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <DashboardPage>
      <DashboardPageHeader
        title="Clients"
        description="Manage and track your customer relationships."
        actions={
          <>
            <ClientSearch search={search} setSearch={setSearch} />
            <button
              onClick={() => setOpen(true)}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand/90"
            >
              + Add Client
            </button>
          </>
        }
      />

      <DashboardPanel>
        {loadingClients ? (
          <div
            className="grid gap-4 p-5 sm:grid-cols-2 sm:p-6"
            role="status"
            aria-label="Loading clients"
          >
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="rounded-xl border border-line p-5"
                aria-hidden="true"
              >
                <div className="mb-4 flex items-center gap-3">
                  <div className="h-11 w-11 animate-pulse rounded-full bg-line motion-reduce:animate-none" />
                  <div className="flex-1 space-y-2">
                    <div className="h-4 w-2/3 animate-pulse rounded bg-line motion-reduce:animate-none" />
                    <div className="h-3 w-1/3 animate-pulse rounded bg-line motion-reduce:animate-none" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="h-3 w-4/5 animate-pulse rounded bg-line motion-reduce:animate-none" />
                  <div className="h-3 w-3/5 animate-pulse rounded bg-line motion-reduce:animate-none" />
                </div>
              </div>
            ))}
            <span className="sr-only">Loading clients</span>
          </div>
        ) : filteredClients.length === 0 ? (
          <DashboardState
            icon={Users}
            title={clients.length === 0 ? "No clients yet" : "No clients found"}
            description={
              clients.length === 0
                ? "Add a client to keep customer details together."
                : `No clients match "${search}". Try a different search.`
            }
          />
        ) : (
          <ClientList clients={filteredClients} />
        )}
      </DashboardPanel>

      {/* Modal */}
      {open && (
        <ClientForm
          onSubmit={handleAdd}
          onClose={() => setOpen(false)}
          loading={loading}
        />
      )}
    </DashboardPage>
  );
}
