"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PlusCircle, FileText, ClipboardList } from "lucide-react";

interface QuotationItem {
  id: string;
  productId: string;
  name: string;
  description?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
}

interface Quotation {
  id: string;
  quoteNo: string;
  quoteDate: string;
  quoteTo: string;
  validityDays?: number;
  discountPercent?: number;
  subtotal?: number;
  discountAmount?: number;
  grandTotal?: number;
  message?: string;
  status: string;
  items: QuotationItem[];
  createdAt: string;
}

export default function QuotationsPage() {
  const [quotations, setQuotations] = useState<Quotation[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  const [viewQuotation, setViewQuotation] = useState<Quotation | null>(null);
  const [editQuotation, setEditQuotation] = useState<Quotation | null>(null);
  const [deleteQuotation, setDeleteQuotation] = useState<Quotation | null>(
    null
  );

  // Fetch all quotations
  async function fetchQuotations() {
    try {
      const res = await fetch("/api/create-quotation");
      const data = await res.json();
      setQuotations(data.quotations || []);
    } catch (err) {
      console.error("Error fetching quotations:", err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchQuotations();
  }, []);

  // Delete quotation
  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/create-quotation/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete");
      setDeleteQuotation(null);
      fetchQuotations();
    } catch (err) {
      console.error(err);
    }
  }

  // Update quotation
  async function handleUpdate(updated: Quotation) {
    try {
      const res = await fetch(`/api/create-quotation/${updated.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated),
      });
      if (!res.ok) throw new Error("Failed to update");
      setEditQuotation(null);
      fetchQuotations();
    } catch (err) {
      console.error(err);
    }
  }

  const filtered = quotations.filter(
    (q) =>
      q.quoteNo.toLowerCase().includes(search.toLowerCase()) ||
      q.quoteTo.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-white min-h-full shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Quotations</h1>
        <Link
          href="/dashboard/quotations/create-quotation"
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition"
        >
          <PlusCircle className="w-5 h-5" />
          Add Quotation
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <div className="p-6 bg-primaryBlue  rounded-2xl shadow hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-100 text-primaryBlue rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Create New</h3>
              <p className="text-sm text-white">Start a new quotation</p>
            </div>
          </div>
          <Link
            href="/dashboard/quotations/create-quotation"
            className="inline-block mt-6 px-4 py-2 text-sm w-full text-center font-medium bg-white text-primaryBlue rounded-lg hover:bg-blue-100"
          >
            Create +
          </Link>
        </div>
        <div className="p-6 bg-gray-900 rounded-2xl shadow hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gray-800 text-white rounded-xl">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                Manage Quotations
              </h3>
              <p className="text-sm text-gray-300">
                View, edit or delete existing quotations
              </p>
            </div>
          </div>
          <Link
            href="/dashboard/quotations"
            className="inline-block mt-6 px-4 py-2 text-sm w-full text-center font-medium bg-white text-gray-900 rounded-lg hover:bg-gray-200"
          >
            Manage
          </Link>
        </div>

        <div className="p-6 bg-green-600 rounded-2xl shadow hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-green-100 text-green-600 rounded-xl">
              <ClipboardList className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                Total Quotations
              </h3>
              <p className="text-sm text-white">All saved quotations</p>
            </div>
          </div>
          <p className="mt-4 text-5xl font-bold text-white">
            {quotations.length}
          </p>
        </div>

        {/* <div className="p-6 bg-yellow-600 rounded-2xl shadow hover:shadow-md transition">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-yellow-100 text-yellow-600 rounded-xl">
              <FileText className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">
                Pending Quotations
              </h3>
              <p className="text-sm text-white">Awaiting approval</p>
            </div>
          </div>
          <p className="mt-4 text-5xl font-bold text-white">
            {quotations.filter((q) => q.status === "pending").length}
          </p>
        </div> */}
      </div>

      {/* Search */}
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-gray-800">
          Recent Quotations
        </h2>
        <input
          type="text"
          placeholder="Search quotations..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-lg px-3 py-2 w-72 shadow-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
        />
      </div>

      {/* Quotations Table */}
      <div className="overflow-x-auto bg-white rounded-2xl shadow">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100 text-gray-700 text-sm uppercase tracking-wider">
            <tr>
              <th className="p-4 border-b">Quote No</th>
              <th className="p-4 border-b">Date</th>
              <th className="p-4 border-b">Client</th>
              <th className="p-4 border-b">Total</th>
              <th className="p-4 border-b">Status</th>
              <th className="p-4 border-b text-center">Actions</th>
            </tr>
          </thead>
          <tbody className="text-gray-600">
            {loading ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            ) : filtered.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-6 text-center text-gray-500">
                  No quotations found.
                </td>
              </tr>
            ) : (
              filtered.map((q) => (
                <tr key={q.id} className="hover:bg-gray-50 transition">
                  <td className="p-4 border-b font-medium">{q.quoteNo}</td>
                  <td className="p-4 border-b">
                    {new Date(q.quoteDate).toLocaleDateString()}
                  </td>
                  <td className="p-4 border-b">{q.quoteTo}</td>
                  <td className="p-4 border-b font-semibold">
                    Pkr {q.grandTotal?.toFixed(2)}
                  </td>
                  <td className="p-4 border-b">
                    <span
                      className={`px-2 py-1 text-xs rounded-full ${
                        q.status === "pending"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {q.status}
                    </span>
                  </td>
                  <td className="p-4 border-b text-center space-x-2">
                    <button
                      onClick={() => setViewQuotation(q)}
                      className="px-3 py-1 text-sm bg-blue-50 text-blue-600 rounded-lg hover:bg-blue-100"
                    >
                      View
                    </button>
                    <button
                      onClick={() => setEditQuotation(q)}
                      className="px-3 py-1 text-sm bg-green-50 text-green-600 rounded-lg hover:bg-green-100"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => setDeleteQuotation(q)}
                      className="px-3 py-1 text-sm bg-red-50 text-red-600 rounded-lg hover:bg-red-100"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* ===== Modals ===== */}
      {viewQuotation && (
        <Modal
          title={`Quotation Details - ${viewQuotation.quoteNo}`}
          onClose={() => setViewQuotation(null)}
        >
          {/* Quotation Meta */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 text-primaryBlue ">
            <div className="flex justify-between p-2 rounded-md bg-blue-100">
              <span className="font-semibold">Quote No:</span>
              <span>{viewQuotation.quoteNo}</span>
            </div>
            <div className="flex justify-between p-2 rounded-md bg-blue-100 ">
              <span className="font-semibold">Date:</span>
              <span>
                {new Date(viewQuotation.quoteDate).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between p-2 rounded-md bg-blue-100">
              <span className="font-semibold">Client:</span>
              <span>{viewQuotation.quoteTo}</span>
            </div>
            <div className="flex justify-between p-2 rounded-md bg-blue-100">
              <span className="font-semibold">Validity (days):</span>
              <span>{viewQuotation.validityDays || "-"}</span>
            </div>
            <div className="flex justify-between p-2 rounded-md bg-blue-100">
              <span className="font-semibold">Status:</span>
              <span>{viewQuotation.status}</span>
            </div>
            <div className="flex justify-between p-2 rounded-md bg-blue-100">
              <span className="font-semibold">Discount %:</span>
              <span>{viewQuotation.discountPercent ?? 0}%</span>
            </div>
          </div>

          {/* Items Table */}
          <h3 className="text-md font-semibold mb-2 bg-primaryBlue p-2 rounded-md text-white">
            Items
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-200 text-sm">
              <thead className="bg-blue-100 text-gray-700">
                <tr>
                  <th className="border px-2 py-1">#</th>
                  <th className="border px-2 py-1">Description</th>
                  <th className="border px-2 py-1">Quantity</th>
                  <th className="border px-2 py-1">Unit</th>
                  <th className="border px-2 py-1">Unit Price (PKR)</th>
                  <th className="border px-2 py-1">Total (PKR)</th>
                </tr>
              </thead>
              <tbody>
                {viewQuotation.items.map((item, idx) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="border px-2 py-1 text-center">{idx + 1}</td>
                    <td className="border px-2 py-1 break-words whitespace-normal">
                      {item.description || "-"}
                    </td>
                    <td className="border px-2 py-1 text-center">
                      {item.quantity}
                    </td>
                    <td className="border px-2 py-1 text-center">
                      {item.unit}
                    </td>
                    <td className="border px-2 py-1 text-right">
                      {item.unitPrice.toLocaleString()}
                    </td>
                    <td className="border px-2 py-1 text-right">
                      {item.totalPrice.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Quotation Summary */}
          <div className="mt-4 text-right text-gray-800 ">
            <p>
              <span className="font-semibold">Subtotal:</span> PKR{" "}
              {viewQuotation.subtotal?.toLocaleString()}
            </p>
            <p>
              <span className="font-semibold">
                Tax ({viewQuotation.discountPercent ?? 0}%):
              </span>{" "}
              PKR {viewQuotation.discountAmount?.toLocaleString()}
            </p>
            <p className="font-semibold text-lg">
              Grand Total: PKR {viewQuotation.grandTotal?.toLocaleString()}
            </p>
          </div>

          <div className="flex justify-end mt-4">
            <button
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              onClick={() => setViewQuotation(null)}
            >
              Close
            </button>
          </div>
        </Modal>
      )}

      {editQuotation && (
        <Modal title="Edit Quotation" onClose={() => setEditQuotation(null)}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleUpdate(editQuotation);
            }}
            className="space-y-4"
          >
            {/* Quotation Meta */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Quote No
                </label>
                <input
                  type="text"
                  className="w-full border px-3 py-2 rounded"
                  value={editQuotation.quoteNo}
                  onChange={(e) =>
                    setEditQuotation({
                      ...editQuotation,
                      quoteNo: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Client
                </label>
                <input
                  type="text"
                  className="w-full border px-3 py-2 rounded"
                  value={editQuotation.quoteTo}
                  onChange={(e) =>
                    setEditQuotation({
                      ...editQuotation,
                      quoteTo: e.target.value,
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Quote Date
                </label>
                <input
                  type="date"
                  className="w-full border px-3 py-2 rounded"
                  value={
                    new Date(editQuotation.quoteDate)
                      .toISOString()
                      .split("T")[0]
                  }
                  onChange={(e) =>
                    setEditQuotation({
                      ...editQuotation,
                      quoteDate: new Date(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Validity (days)
                </label>
                <input
                  type="number"
                  className="w-full border px-3 py-2 rounded"
                  value={editQuotation.validityDays || 0}
                  onChange={(e) =>
                    setEditQuotation({
                      ...editQuotation,
                      validityDays: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Discount %
                </label>
                <input
                  type="number"
                  className="w-full border px-3 py-2 rounded"
                  value={editQuotation.discountPercent ?? 0} // Fix undefined issue
                  onChange={(e) =>
                    setEditQuotation({
                      ...editQuotation,
                      discountPercent: Number(e.target.value),
                    })
                  }
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1">
                  Status
                </label>
                <select
                  className="w-full border px-3 py-2 rounded"
                  value={editQuotation.status}
                  onChange={(e) =>
                    setEditQuotation({
                      ...editQuotation,
                      status: e.target.value,
                    })
                  }
                >
                  <option value="pending">Pending</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {/* Message
            <div>
              <label className="block text-sm font-semibold mb-1">
                Message / Notes
              </label>
              <textarea
                className="w-full border px-3 py-2 rounded"
                value={editQuotation.message || ""}
                onChange={(e) =>
                  setEditQuotation({
                    ...editQuotation,
                    message: e.target.value,
                  })
                }
              />
            </div> */}

            {/* Items Section */}
            <div className="overflow-x-auto mt-4">
              <h4 className="text-md font-semibold mb-2">Quotation Items</h4>
              <table className="w-full border-collapse border border-gray-300 text-gray-700">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-2 py-1 text-left w-10">S.No</th>
                    <th className="border px-2 py-1 text-left">Description</th>
                    <th className="border px-2 py-1 text-left w-24">Unit</th>
                    <th className="border px-2 py-1 text-left w-24">
                      Quantity
                    </th>
                    <th className="border px-2 py-1 text-left w-32">
                      Unit Price
                    </th>
                    <th className="border px-2 py-1 text-left w-32">
                      Total Price
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {editQuotation.items.map((item, idx) => (
                    <tr key={item.id} className="align-top">
                      <td className="border px-2 py-1">{idx + 1}</td>
                      <td className="border px-2 py-1">
                        <textarea
                          className="w-full resize-none border-none p-0 m-0"
                          value={item.description || ""}
                          onChange={(e) => {
                            const updatedItems = [...editQuotation.items];
                            updatedItems[idx].description = e.target.value;
                            setEditQuotation({
                              ...editQuotation,
                              items: updatedItems,
                            });
                          }}
                        />
                      </td>
                      <td className="border px-2 py-1">
                        <input
                          type="text"
                          className="w-full border-none p-0"
                          value={item.unit}
                          onChange={(e) => {
                            const updatedItems = [...editQuotation.items];
                            updatedItems[idx].unit = e.target.value;
                            setEditQuotation({
                              ...editQuotation,
                              items: updatedItems,
                            });
                          }}
                        />
                      </td>
                      <td className="border px-2 py-1">
                        <input
                          type="number"
                          className="w-full border-none p-0"
                          value={item.quantity}
                          onChange={(e) => {
                            const updatedItems = [...editQuotation.items];
                            updatedItems[idx].quantity = Number(e.target.value);
                            updatedItems[idx].totalPrice =
                              updatedItems[idx].quantity *
                              updatedItems[idx].unitPrice;
                            setEditQuotation({
                              ...editQuotation,
                              items: updatedItems,
                            });
                          }}
                        />
                      </td>
                      <td className="border px-2 py-1">
                        <input
                          type="number"
                          className="w-full border-none p-0"
                          value={item.unitPrice}
                          onChange={(e) => {
                            const updatedItems = [...editQuotation.items];
                            updatedItems[idx].unitPrice = Number(
                              e.target.value
                            );
                            updatedItems[idx].totalPrice =
                              updatedItems[idx].quantity *
                              updatedItems[idx].unitPrice;
                            setEditQuotation({
                              ...editQuotation,
                              items: updatedItems,
                            });
                          }}
                        />
                      </td>
                      <td className="border px-2 py-1">
                        {item.totalPrice.toFixed(2)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Totals */}
            <div className="mt-4 text-right border-t pt-3 space-y-1">
              {/** Calculate subtotal once **/}
              {(() => {
                const subtotal = editQuotation.items.reduce(
                  (sum, i) => sum + i.totalPrice,
                  0
                );
                const discountPercent = editQuotation.discountPercent ?? 0;
                const discountAmount = (subtotal * discountPercent) / 100;
                const grandTotal = subtotal - discountAmount;

                return (
                  <>
                    <p>
                      <b>Subtotal:</b> {subtotal.toFixed(2)}
                    </p>
                    <p>
                      <b>Discount ({discountPercent}%):</b>{" "}
                      {discountAmount.toFixed(2)}
                    </p>
                    <p>
                      <b>Grand Total:</b> {grandTotal.toFixed(2)}
                    </p>
                  </>
                );
              })()}
            </div>

            {/* Action Buttons */}
            <div className="flex justify-end gap-2 mt-4">
              <button
                type="button"
                className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
                onClick={() => setEditQuotation(null)}
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Save
              </button>
            </div>
          </form>
        </Modal>
      )}

      {deleteQuotation && (
        <Modal
          title="Delete Quotation"
          onClose={() => setDeleteQuotation(null)}
        >
          <p>
            Are you sure you want to delete quotation{" "}
            <b>{deleteQuotation.quoteNo}</b>?
          </p>
          <div className="flex justify-end gap-2 mt-4">
            <button
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
              onClick={() => setDeleteQuotation(null)}
            >
              Cancel
            </button>
            <button
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
              onClick={() => handleDelete(deleteQuotation.id)}
            >
              Delete
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}

// Reusable Modal Component
interface ModalProps {
  title: string;
  children: React.ReactNode;
  onClose: () => void;
}

function Modal({ title, children, onClose }: ModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-lg w-[70%] h-[90%] overflow-y-auto">
        <div className=" flex justify-between items-center mb-4 bg-primaryBlue p-6 text-white">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="text-white hover:text-gray-700 text-xl font-bold"
          >
            ×
          </button>
        </div>
        <div className=" p-6">{children}</div>
      </div>
    </div>
  );
}
