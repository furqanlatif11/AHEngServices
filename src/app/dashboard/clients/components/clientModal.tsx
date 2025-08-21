"use client";
import { Client } from "@/types/clients";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";

type ClientModalProps = {
  open: boolean;
  setOpen: (val: boolean) => void;
  mode: "view" | "edit" | "delete";
  client: Client;
  onDeleteConfirm?: (id: string) => Promise<void>; // notify parent
  onUpdateConfirm?: (updated: Client) => Promise<void>; // notify parent
  onSubmit?: (updatedClient: Client) => Promise<void | Client>; // <- MUST match usage
};

const LABELS: Record<string, string> = {
  clientName: "Client Name",
  contactPerson: "Contact Person",
  email: "Email",
  phone: "Phone",
  address: "Head Office Address",
  city: "City",
  country: "Country",
  industry: "Industry",
  clientNTN: "NTN",
  clientGST: "GST",
  sitePerson: "Site Person Name",
  siteAddress: "Site Address",
  sitePersonContact: "Site Person Contact",
};

export default function ClientModal({
  open,
  setOpen,
  mode,
  client,
  onDeleteConfirm,
  onUpdateConfirm,
}: ClientModalProps) {
  const [form, setForm] = useState<Client>({ ...client });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setForm({ ...client }); // reset form when client changes
  }, [client]);

  // Update client
  const handleUpdate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/clients/${client.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to update client");

      toast.success("Client updated successfully");
      onUpdateConfirm && onUpdateConfirm(data); // notify parent
      setOpen(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to update client");
    } finally {
      setLoading(false);
    }
  };

  // Delete client
  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/clients/${client.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to delete client");

      toast.success("Client deleted successfully");
      onDeleteConfirm && onDeleteConfirm(client.id); // notify parent
      setOpen(false);
    } catch (err: any) {
      console.error(err);
      toast.error(err.message || "Failed to delete client");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur bg-black/40 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90%] flex flex-col overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center bg-primaryBlue text-white px-6 py-4 rounded-t-2xl">
          <h2 className="text-xl font-semibold">
            {mode === "view"
              ? "View Client"
              : mode === "edit"
              ? "Edit Client"
              : "Delete Client"}
          </h2>
          <button onClick={() => setOpen(false)}>✕</button>
        </div>

        {/* Body */}
        {mode === "delete" ? (
          <div className="p-8 text-center">
            <p className="text-lg text-gray-700 mb-6">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{client.clientName}</span> client?
            </p>
          </div>
        ) : (
          <div className="flex flex-col md:flex-row p-6 gap-6">
            <div className="flex-1 space-y-4">
              {(
                [
                  "clientName",
                  "contactPerson",
                  "email",
                  "phone",
                  "address",
                  "city",
                  "country",
                  "industry",
                ] as (keyof Client)[]
              ).map((key) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700">
                    {LABELS[key]}
                  </label>
                  {mode === "view" ? (
                    <p className="text-gray-900">{form[key] || "-"}</p>
                  ) : (
                    <input
                      type="text"
                      value={form[key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  )}
                </div>
              ))}
            </div>
            <div className="flex-1 space-y-4">
              {(
                [
                  "clientNTN",
                  "clientGST",
                  "sitePerson",
                  "siteAddress",
                  "sitePersonContact",
                ] as (keyof Client)[]
              ).map((key) => (
                <div key={key}>
                  <label className="block text-sm font-medium text-gray-700">
                    {LABELS[key]}
                  </label>
                  {mode === "view" ? (
                    <p className="text-gray-900">{form[key] || "-"}</p>
                  ) : (
                    <input
                      type="text"
                      value={form[key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end gap-4 p-6 border-t">
          <button
            onClick={() => setOpen(false)}
            disabled={loading}
            className="px-4 py-2 border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>

          {mode === "edit" && (
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          )}

          {mode === "delete" && (
            <button
              onClick={handleDelete}
              disabled={loading}
              className="px-5 py-2 bg-red-600 text-white rounded-lg disabled:opacity-50"
            >
              {loading ? "Deleting..." : "Delete"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
