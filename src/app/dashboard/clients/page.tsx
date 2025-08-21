"use client";
import { useState, useEffect } from "react";
import ClientList from "./components/clientList";
import ClientForm from "./components/clientForm";
import { Client } from "@/types/clients";
import ClientSearch from "./components/clientSearch";
import { toast, Toaster } from "react-hot-toast";
export default function ClientPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false); // add/edit form loading
  const [loadingClients, setLoadingClients] = useState(true); // fetching clients loading
  const [search, setSearch] = useState("");

  // DELETE client
  // const handleDelete = async (id: string) => {
  //   try {
  //     const res = await fetch(`/api/clients/${id}`, { method: "DELETE" });
  //     if (!res.ok) throw new Error("Failed to delete client");

  //     setClients((prev) => prev.filter((c) => c.id !== id));
  //     return true;
  //   } catch (error) {
  //     console.error(error);
  //     return false;
  //   }
  // };

  // UPDATE client
  // const handleUpdate = async (updated: Client) => {
  //   try {
  //     const res = await fetch(`/api/clients/${updated.id}`, {
  //       method: "PUT",
  //       headers: { "Content-Type": "application/json" },
  //       body: JSON.stringify(updated),
  //     });
  //     if (!res.ok) throw new Error("Failed to update client");

  //     const data = await res.json();
  //     setClients((prev) => prev.map((c) => (c.id === data.id ? data : c)));
  //     return data;
  //   } catch (error) {
  //     console.error(error);
  //     throw error;
  //   }
  // };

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
    <div className="space-y-6 bg-white rounded-2xl shadow ">
      <div className="flex justify-between items-center bg-primaryBlue text-white px-6 py-4 rounded-t-2xl">
        <h1 className="text-3xl font-bold">Clients</h1>
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 bg-white text-primaryBlue rounded-lg hover:bg-gray-100 transition"
        >
          + Add Client
        </button>
      </div>

      {/* Search */}
      <ClientSearch search={search} setSearch={setSearch} />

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
