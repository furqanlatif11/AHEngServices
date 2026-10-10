"use client";
import { FormEvent, useState } from "react";
import { Client } from "@/types/clients";

type Props = {
  initialData?: Omit<Client, "id">;
  onSubmit: (data: Omit<Client, "id">) => void;
  onClose: () => void;
  loading?: boolean;
};

export default function ClientForm({ initialData, onSubmit, onClose, loading }: Props) {
  const [form, setForm] = useState<Omit<Client, "id">>(
    initialData || {
      clientName: "",
      contactPerson: "",
      email: "",
      phone: "",
      address: "",
      city: "",
      country: "Pakistan",
      industry: "",
      clientNTN: "",
      clientGST: "",
      sitePerson: "",
      siteAddress: "",
      sitePersonContact: "",
    }
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSubmit(form);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-form-title"
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <h2 id="client-form-title" className="text-lg font-semibold text-text">
            {initialData ? "Edit Client" : "Add Client"}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close client form" className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-text">
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 overflow-y-auto p-5 sm:p-6">
          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-muted">Client Name <span className="text-rose-600">*</span></label>
                <input
                  type="text"
                  value={form.clientName}
                  onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  required
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-muted">Head Office Contact Person Name (Procurement Dept.)</label>
                <input
                  type="text"
                  value={form.contactPerson ?? ""}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-muted">Email</label>
                <input
                  type="email"
                  value={form.email ?? ""}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-muted">Phone</label>
                <input
                  type="text"
                  value={form.phone ?? ""}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-muted">Head Office Address</label>
                <input
                  type="text"
                  value={form.address ?? ""}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="City"
                  value={form.city ?? ""}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={form.country ?? ""}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="NTN"
                  value={form.clientNTN ?? ""}
                  onChange={(e) => setForm({ ...form, clientNTN: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
                <input
                  type="text"
                  placeholder="GST"
                  value={form.clientGST ?? ""}
                  onChange={(e) => setForm({ ...form, clientGST: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium text-muted">Industry</label>
                <input
                  type="text"
                  value={form.industry ?? ""}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>
          </div>
          <div className="grid gap-4 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-3">
              <div className="w-full">
                <label className="mb-1 block text-sm font-medium text-muted">Site Person Name *</label>
                <input
                  type="text"
                  value={form.sitePerson ?? ""}
                  onChange={(e) => setForm({ ...form, sitePerson: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
              <div className="w-full">
                <label className="mb-1 block text-sm font-medium text-muted">Site Person Contact Number</label>
                <input
                  type="text"
                  value={form.sitePersonContact ?? ""}
                  onChange={(e) => setForm({ ...form, sitePersonContact: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
             
              <div className="w-full">
                <label className="mb-1 block text-sm font-medium text-muted">Site Address</label>
                <input
                  type="text"
                  value={form.siteAddress ?? ""}
                  onChange={(e) => setForm({ ...form, siteAddress: e.target.value })}
                  className="h-10 w-full rounded-lg border border-line bg-surface px-3 text-sm text-text outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </div>
            </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t border-line pt-4">
            <button
              type="button"
              onClick={onClose}
              className="h-10 rounded-lg border border-line bg-surface px-4 text-sm font-medium text-text transition-colors hover:bg-canvas"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand/90 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Client"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
