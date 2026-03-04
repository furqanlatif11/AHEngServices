"use client";

import { Quotation } from "@/types/quotation";
import Modal from "./modal";

interface ViewQuotationModalProps {
  quotation: Quotation;
  onClose: () => void;
}

export default function ViewQuotationModal({
  quotation,
  onClose,
}: ViewQuotationModalProps) {
  return (
    <Modal
      title=""
      onClose={onClose}
    >
      <div className="flex flex-col gap-6">

        {/* ===== Header Section ===== */}
        <div className="rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white shadow-md">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-xl font-semibold">
                Quotation #{quotation.quoteNo}
              </h2>
              <p className="text-sm text-blue-100">
                Issued on{" "}
                {new Date(quotation.quoteDate).toLocaleDateString()}
              </p>
            </div>

            <span className="rounded-full bg-white/20 px-4 py-1 text-sm font-medium backdrop-blur">
              {quotation.status}
            </span>
          </div>
        </div>

        {/* ===== Quotation Info Grid ===== */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

          <InfoCard label="Client" value={quotation.quoteTo} />
          <InfoCard label="Validity (Days)" value={quotation.validityDays || "-"} />
          <InfoCard label="Delivery Time" value={quotation.deliveryDays || "-"} />
          <InfoCard label="Discount %" value={`${quotation.discountPercent ?? 0}%`} />

        </div>

        {/* ===== Items Section ===== */}
        <div>
          <h3 className="text-lg font-semibold mb-3 text-gray-800">
            Quotation Items
          </h3>

          <div className="overflow-hidden rounded-xl border border-gray-200 shadow-sm">
            <div className="max-h-[350px] overflow-y-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 text-gray-600 sticky top-0 z-10">
                  <tr>
                    <th className="px-4 py-3 text-left">#</th>
                    <th className="px-4 py-3 text-left">Description</th>
                    <th className="px-4 py-3 text-center">Qty</th>
                    <th className="px-4 py-3 text-center">Unit</th>
                    <th className="px-4 py-3 text-right">Unit Price</th>
                    <th className="px-4 py-3 text-right">Total</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-gray-100">
                  {quotation.items.map((item, idx) => (
                    <tr
                      key={item.id}
                      className="hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-4 py-3">{idx + 1}</td>

                      <td className="px-4 py-3 text-gray-700">
                        {item.description || "-"}
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.quantity}
                      </td>

                      <td className="px-4 py-3 text-center">
                        {item.unit}
                      </td>

                      <td className="px-4 py-3 text-right font-medium">
                        PKR {item.unitPrice.toLocaleString()}
                      </td>

                      <td className="px-4 py-3 text-right font-semibold text-gray-800">
                        PKR {item.totalPrice.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* ===== Summary Section ===== */}
        <div className="flex justify-end">
          <div className="w-full sm:w-[350px] rounded-xl bg-gray-50 p-5 border border-gray-200 shadow-sm">

            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">Subtotal</span>
              <span className="font-medium">
                PKR {quotation.subtotal?.toLocaleString()}
              </span>
            </div>

            <div className="flex justify-between text-sm mb-2">
              <span className="text-gray-600">
                Discount ({quotation.discountPercent ?? 0}%)
              </span>
              <span className="font-medium text-red-500">
                - PKR {quotation.discountAmount?.toLocaleString()}
              </span>
            </div>

            <div className="border-t pt-3 mt-3 flex justify-between text-base font-semibold">
              <span>Grand Total</span>
              <span className="text-blue-600">
                PKR {quotation.grandTotal?.toLocaleString()}
              </span>
            </div>

          </div>
        </div>

        {/* ===== Footer Actions ===== */}
        <div className="flex justify-end gap-3 pt-2">
          <button
            className="px-5 py-2 rounded-lg border border-gray-300 text-sm hover:bg-gray-100 transition"
            onClick={onClose}
          >
            Close
          </button>
        </div>

      </div>
    </Modal>
  );
}

/* Reusable Info Card */
function InfoCard({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <p className="text-xs text-gray-500 mb-1">{label}</p>
      <p className="text-sm font-semibold text-gray-800">{value}</p>
    </div>
  );
}