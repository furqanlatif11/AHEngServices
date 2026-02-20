"use client";

import { useState, useEffect } from "react";
import { Quotation, QuotationItem } from "@/types/quotation";
import toast from "react-hot-toast";

import Modal from "./modal";
import { calculateQuotationTotals } from "@/app/utils/quotationCalculations";

interface EditQuotationModalProps {
  quotation: Quotation;
  onClose: () => void;
  onUpdate: (quotation: Quotation) => void;
}

export default function EditQuotationModal({
  quotation,
  onClose,
  onUpdate,
}: EditQuotationModalProps) {
  const [editQuotation, setEditQuotation] = useState<Quotation>(quotation);
  const [isSaving, setIsSaving] = useState(false);
  // Recalculate totals whenever items or discount changes
  useEffect(() => {
    const { subtotal, discountAmount, grandTotal } = calculateQuotationTotals(
      editQuotation.items,
      editQuotation.discountPercent || 0
    );

    setEditQuotation((prev) => ({
      ...prev,
      subtotal,
      discountAmount,
      grandTotal,
    }));
  }, [editQuotation.items, editQuotation.discountPercent]);

const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();
  try {
    setIsSaving(true);
    await onUpdate(editQuotation); // assume async API call
    toast.success("Quotation updated successfully!");
  } catch (error) {
    console.error(error);
    toast.error("Failed to update quotation.");
  } finally {
    setIsSaving(false);
  }
};

  useEffect(() => {
    setEditQuotation(quotation);
  }, [quotation]);

  // Recalculate totals whenever items or discount changes
  useEffect(() => {
    const { subtotal, discountAmount, grandTotal } = calculateQuotationTotals(
      editQuotation.items,
      editQuotation.discountPercent || 0
    );

    setEditQuotation((prev) => ({
      ...prev,
      subtotal,
      discountAmount,
      grandTotal,
    }));
  }, [editQuotation.items, editQuotation.discountPercent]);

  const updateItem = <K extends keyof QuotationItem>(
    index: number,
    field: K,
    value: QuotationItem[K]
  ) => {
    const updatedItems = [...editQuotation.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };

    if (field === "quantity" || field === "unitPrice") {
      updatedItems[index].totalPrice =
        updatedItems[index].quantity * updatedItems[index].unitPrice;
    }

    setEditQuotation((prev) => ({ ...prev, items: updatedItems }));
  };

  const deleteQuotationItem = async (itemId: string) => {
    const res = await fetch(`/api/quotation-item/${itemId}`, {
      method: "DELETE",
    });
    if (!res.ok) throw new Error("Failed to delete quotation item");
    return res.json();
  };
  const removeItem = async (index: number) => {
    const item = editQuotation.items[index];
    if (!item.id) return;

    try {
      // Call backend API to delete item
      await deleteQuotationItem(item.id);

      // Update local state
      const updatedItems = editQuotation.items.filter((_, i) => i !== index);
      setEditQuotation((prev) => ({
        ...prev,
        items: updatedItems,
      }));
    } catch (err) {
      console.error("Failed to delete item:", err);
      alert("Failed to delete item. Please try again.");
    }
  };

  // auto-resize textarea when items change
  useEffect(() => {
    const areas = document.querySelectorAll<HTMLTextAreaElement>("textarea.auto-resize");
    areas.forEach((a) => {
      a.style.height = "auto";
      a.style.height = a.scrollHeight + "px";
    });
  }, [editQuotation.items]);

  return (
    <Modal title="Edit Quotation" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Quotation Meta */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Meta fields here... (same as before) */}
          <div>
            <label className="block text-sm font-semibold mb-1">Quote No</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editQuotation.quoteNo}
              onChange={(e) =>
                setEditQuotation({ ...editQuotation, quoteNo: e.target.value })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Client</label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editQuotation.quoteTo}
              onChange={(e) =>
                setEditQuotation({ ...editQuotation, quoteTo: e.target.value })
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
                new Date(editQuotation.quoteDate).toISOString().split("T")[0]
              }
              onChange={(e) =>
                setEditQuotation({
                  ...editQuotation,
                  quoteDate: e.target.value,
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
              Delivery Time
            </label>
            <input
              type="text"
              className="w-full border px-3 py-2 rounded"
              value={editQuotation.deliveryDays || 0}
              onChange={(e) =>
                setEditQuotation({
                  ...editQuotation,
                  deliveryDays: String(e.target.value),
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
              step="0.01"
              className="w-full border px-3 py-2 rounded"
              value={editQuotation.discountPercent ?? 0}
              onChange={(e) =>
                setEditQuotation({
                  ...editQuotation,
                  discountPercent: Number(e.target.value),
                })
              }
            />
          </div>
          <div>
            <label className="block text-sm font-semibold mb-1">Status</label>
            <select
              className="w-full border px-3 py-2 rounded"
              value={editQuotation.status}
              onChange={(e) =>
                setEditQuotation({ ...editQuotation, status: e.target.value })
              }
            >
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </div>

        {/* Items Section */}
        <div className="overflow-x-auto mt-4">
          <h4 className="text-md font-semibold mb-2">Quotation Items</h4>
          <table className="w-full border-collapse border border-gray-300 text-gray-700">
            <thead className="bg-gray-100">
              <tr>
                <th className="border px-2 py-1 w-10">S.No</th>
                <th className="border px-2 py-1">Description</th>
                <th className="border px-2 py-1 w-24">Unit</th>
                <th className="border px-2 py-1 w-24">Quantity</th>
                <th className="border px-2 py-1 w-32">Unit Price</th>
                <th className="border px-2 py-1 w-32">Total Price</th>
                <th className="border px-2 py-1 w-20 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {editQuotation.items.map((item, idx) => (
                <tr key={item.id} className="align-top">
                  <td className="border px-2 py-1 text-center">{idx + 1}</td>
                  <td className="border px-2 py-1">
                    <textarea
                      className="w-full resize-none border-none p-0 m-0 overflow-hidden auto-resize"
                      rows={1}
                      value={item.description || ""}
                      onChange={(e) => {
                        updateItem(idx, "description", e.target.value);
                      }}
                      onInput={(e) => {
                        const t = e.currentTarget;
                        t.style.height = "auto";
                        t.style.height = t.scrollHeight + "px";
                      }}
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      type="text"
                      className="w-full border-none p-0"
                      value={item.unit}
                      onChange={(e) => updateItem(idx, "unit", e.target.value)}
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      type="number"
                      className="w-full border-none p-0"
                      value={item.quantity}
                      onChange={(e) =>
                        updateItem(idx, "quantity", Number(e.target.value))
                      }
                    />
                  </td>
                  <td className="border px-2 py-1">
                    <input
                      type="number"
                      step="0.01"
                      className="w-full border-none p-0"
                      value={item.unitPrice}
                      onChange={(e) =>
                        updateItem(idx, "unitPrice", Number(e.target.value))
                      }
                    />
                  </td>
                  <td className="border px-2 py-1 text-right">
                    {item.totalPrice.toFixed(2)}
                  </td>
                  <td className="border px-2 py-1 text-center">
                    <button
                      type="button"
                      onClick={() => removeItem(idx)}
                      className="px-2 py-1 text-xs bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Totals */}
        <div className="mt-4 text-right border-t pt-3 space-y-1">
          <p>
            <b>Subtotal:</b> PKR {editQuotation.subtotal?.toFixed(2)}
          </p>
          <p>
            <b>Discount ({editQuotation.discountPercent ?? 0}%):</b> PKR{" "}
            {editQuotation.discountAmount?.toFixed(2)}
          </p>
          <p className="text-lg">
            <b>Grand Total:</b> PKR {editQuotation.grandTotal?.toFixed(2)}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex justify-end gap-2 mt-4">
          <button
            type="button"
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            type="submit"
            disabled={isSaving}
            className={`px-4 py-2 rounded text-white flex items-center justify-center
    ${
      isSaving
        ? "bg-blue-400 cursor-not-allowed"
        : "bg-blue-600 hover:bg-blue-700"
    }`}
          >
            {isSaving ? (
              <>
                <svg
                  className="animate-spin h-4 w-4 mr-2 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
                Saving...
              </>
            ) : (
              "Save Changes"
            )}
          </button>
        </div>
      </form>
    </Modal>
  );
}
