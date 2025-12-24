"use client";
import { useState, useEffect } from "react";
import ClientList from "./components/clientList";
import ClientForm from "./components/clientForm";
import { Client } from "@/types/clients";
import ClientSearch from "./components/clientSearch";
import { toast } from "react-hot-toast";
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
    <div className="bg-white p-4 rounded-2xl shadow-lg border border-gray-200 min-h-full">
      <div className="flex flex-col gap-4 px-6 py-5 border-b border-gray-200">
  {/* Top Row */}
  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
    
    {/* Title */}
    <div>
      <h1 className="text-2xl md:text-3xl font-semibold text-gray-900 tracking-tight">
        Clients
      </h1>
      <p className="text-sm text-gray-500">
        Manage and track your customer relationships
      </p>
    </div>

    {/* Actions */}
    <div className="flex items-center gap-3">
      <ClientSearch search={search} setSearch={setSearch} />

      <button
        onClick={() => setOpen(true)}
        className="
          flex items-center gap-2
          px-4 py-2.5
          bg-primaryBlue text-white
          rounded-lg font-medium
          shadow-sm hover:shadow-md
          hover:bg-primaryBlue/90
          transition-all
        "
      >
        + Add Client
      </button>
    </div>
  </div>
</div>


      {/* Search */}
      {/* <ClientSearch search={search} setSearch={setSearch} /> */}

      {/* Loading State */}
      {loadingClients ? (
        <div className="grid gap-4 px-6 py-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="animate-pulse border rounded-lg p-4 shadow-sm"
            >
              <div className="h-4 bg-gray-300 rounded w-1/3 mb-3"></div>
              <div className="h-3 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <ClientList clients={filteredClients} />
      )}

      {/* Modal */}
      {open && (
        <ClientForm
          onSubmit={handleAdd}
          onClose={() => setOpen(false)}
          loading={loading}
        />
      )}
    </div>
  );
}
