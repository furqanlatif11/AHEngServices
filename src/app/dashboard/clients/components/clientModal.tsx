"use client";
import { Client } from "@/types/clients";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
type ClientModalProps = {
  open: boolean;
  setOpen: (val: boolean) => void;
  mode: "view" | "edit" | "delete";
  client: Client;
  onDeleteConfirm?: (id: string) => Promise<boolean>; // expects a Promise<boolean>
  onSubmit?: (updated: Client) => Promise<Client>; // expects a Promise<Client>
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
  onSubmit,
}: ClientModalProps) {
  const [form, setForm] = useState({ ...client });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setForm({ ...client }); // reset form when client changes
  }, [client]);

  const handleUpdate = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/clients/${client.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("Update failed");

      const updatedClient = await res.json();
      onSubmit?.(updatedClient); // notify parent
      toast.success("Client updated successfully");
      setOpen(false);
    } catch {
      toast.error("Failed to update client");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    setLoading(true);
    try {
      const res = await fetch(`/api/clients/${client.id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Delete failed");

      onDeleteConfirm?.(client.id); // notify parent
      toast.success("Client deleted successfully");
      setOpen(false);
    } catch {
      toast.error("Failed to delete client");
    } finally {
      setLoading(false);
    }
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-modal-title"
        className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-line bg-surface px-5 py-4 sm:px-6">
          <h2 id="client-modal-title" className="text-lg font-semibold text-text">
            {mode === "view"
              ? "View Client"
              : mode === "edit"
              ? "Edit Client"
              : "Delete Client"}
          </h2>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close client dialog"
            className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-text"
          >
            ✕
          </button>
        </div>

        {mode === "delete" ? (
          <div className="overflow-y-auto p-6 text-center sm:p-8">
            <p className="text-base text-text">
              Are you sure you want to delete{" "}
              <span className="font-semibold">{client.clientName}</span> client?
            </p>
          </div>
        ) : (
          <div className="grid gap-5 overflow-y-auto p-5 sm:grid-cols-2 sm:p-6">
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
                  <label htmlFor={`client-${key}`} className="mb-1 block text-sm font-medium text-muted">
                    {LABELS[key]}
                  </label>
                  {mode === "view" ? (
                    <p className="min-h-10 rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-text">
                      {form[key] || "—"}
                    </p>
                  ) : (
                    <input
                      id={`client-${key}`}
                      type="text"
                      value={form[key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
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
                  <label htmlFor={`client-${key}`} className="mb-1 block text-sm font-medium text-muted">
                    {LABELS[key]}
                  </label>
                  {mode === "view" ? (
                    <p className="min-h-10 rounded-lg border border-line bg-canvas px-3 py-2 text-sm text-text">
                      {form[key] || "—"}
                    </p>
                  ) : (
                    <input
                      id={`client-${key}`}
                      type="text"
                      value={form[key] || ""}
                      onChange={(e) =>
                        setForm({ ...form, [key]: e.target.value })
                      }
                      className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                    />
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="flex flex-wrap justify-end gap-3 border-t border-line bg-canvas px-5 py-4 sm:px-6">
          <button
            type="button"
            onClick={() => setOpen(false)}
            disabled={loading}
            className="h-10 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-text transition-colors hover:bg-canvas disabled:opacity-50"
          >
            Cancel
          </button>
          {mode === "edit" && (
            <button
              type="button"
              onClick={handleUpdate}
              disabled={loading}
              className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand/90 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save"}
            </button>
          )}
          {mode === "delete" && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={loading}
              className="h-10 rounded-lg bg-rose-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-rose-700 disabled:opacity-50"
            >
              {loading ? "Deleting..." : "Delete"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
