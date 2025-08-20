"use client";
import { useState, useEffect } from "react";
import ClientList from "./components/clientList";
import ClientForm from "./components/clientForm";
import { Client } from "@/types/clients";
import ClientSearch from "./components/clientSearch";

export default function ClientPage() {
  const [clients, setClients] = useState<Client[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");

// DELETE client
const handleDelete = async (id: string) => {
  try {
    const res = await fetch(`/api/clients/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error("Failed to delete client");

    setClients(prev => prev.filter(c => c.id !== id));
    return true; // success for modal
  } catch (error) {
    console.error(error);
    return false; // failure
  }
};

// UPDATE client
const handleUpdate = async (updated: Client) => {
  try {
    const res = await fetch(`/api/clients/${updated.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    });
    if (!res.ok) throw new Error("Failed to update client");

    const data = await res.json();
    setClients(prev => prev.map(c => (c.id === data.id ? data : c)));
    return data; // return updated client
  } catch (error) {
    console.error(error);
    throw error;
  }
};

  useEffect(() => {
    fetch("/api/clients")
      .then((res) => res.json())
      .then((data: Client[]) => setClients(data));
  }, []);

  const handleAdd = async (form: Omit<Client, "id">) => {
    setLoading(true);
    const res = await fetch("/api/clients", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });
    const newClient = await res.json();
    setClients((prev) => [newClient, ...prev]);
    setOpen(false);
    setLoading(false);
  };
  const filteredClients = clients.filter((c) =>
    [c.clientName, c.email, c.phone, c.city, c.country]
      .filter(Boolean)
      .some((field) => field?.toLowerCase().includes(search.toLowerCase()))
  );
  return (
    <div className="space-y-6 bg-white rounded-2xl shadow h-full">
      <div className="flex justify-between items-center bg-primaryBlue text-white px-6 py-4 rounded-t-2xl">
        <h1 className="text-2xl font-bold">Clients</h1>
        <button
          onClick={() => setOpen(true)}
          className="px-4 py-2 bg-white text-primaryBlue rounded-lg hover:bg-gray-100 transition"
        >
          + Add Client
        </button>
      </div>

      {/* Client List */}
      <ClientSearch search={search} setSearch={setSearch} />
      <ClientList clients={filteredClients} />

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
