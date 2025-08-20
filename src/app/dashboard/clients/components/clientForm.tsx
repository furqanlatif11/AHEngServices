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
    <div className="fixed inset-0 flex items-center justify-center backdrop-blur bg-opacity-40 z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl">
        {/* Header */}
        <div className="flex items-center justify-between border-b px-6 py-4 text-white bg-primaryBlue rounded-t-2xl">
          <h2 className="text-xl font-semibold ">Client Form</h2>
          <button onClick={onClose} className="text-white hover:text-gray-300">
            ✕
          </button>
        </div>

        {/* Form Content */}
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-2 gap-6">
            {/* Left Column */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Client Name <span className="text-red-600">*</span></label>
                <input
                  type="text"
                  value={form.clientName}
                  onChange={(e) => setForm({ ...form, clientName: e.target.value })}
                  required
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Head Office Contact Person Name(Procurement Dept.)</label>
                <input
                  type="text"
                  value={form.contactPerson ?? ""}
                  onChange={(e) => setForm({ ...form, contactPerson: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Email</label>
                <input
                  type="email"
                  value={form.email ?? ""}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Phone</label>
                <input
                  type="text"
                  value={form.phone ?? ""}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Head Office Address</label>
                <input
                  type="text"
                  value={form.address ?? ""}
                  onChange={(e) => setForm({ ...form, address: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="City"
                  value={form.city ?? ""}
                  onChange={(e) => setForm({ ...form, city: e.target.value })}
                  className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="Country"
                  value={form.country ?? ""}
                  onChange={(e) => setForm({ ...form, country: e.target.value })}
                  className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="NTN"
                  value={form.clientNTN ?? ""}
                  onChange={(e) => setForm({ ...form, clientNTN: e.target.value })}
                  className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
                <input
                  type="text"
                  placeholder="GST"
                  value={form.clientGST ?? ""}
                  onChange={(e) => setForm({ ...form, clientGST: e.target.value })}
                  className="flex-1 border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Industry</label>
                <input
                  type="text"
                  value={form.industry ?? ""}
                  onChange={(e) => setForm({ ...form, industry: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>
          </div>
          <hr />
          <div className=" flex gap-4">
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700">Site Person Name *</label>
                <input
                  type="text"
                  value={form.sitePerson ?? ""}
                  onChange={(e) => setForm({ ...form, sitePerson: e.target.value })}
                  required
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700">Site Person Contact Number</label>
                <input
                  type="text"
                  value={form.sitePersonContact ?? ""}
                  onChange={(e) => setForm({ ...form, sitePersonContact: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
             
              <div className="w-full">
                <label className="block text-sm font-medium text-gray-700">Site Address</label>
                <input
                  type="text"
                  value={form.siteAddress ?? ""}
                  onChange={(e) => setForm({ ...form, siteAddress: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 outline-none"
                />
              </div>
            </div>

          {/* Footer */}
          <div className="flex justify-end gap-3 border-t pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded-lg hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? "Saving..." : "Save Client"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
