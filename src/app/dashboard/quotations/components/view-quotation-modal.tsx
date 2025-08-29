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
    <Modal title={`Quotation Details - ${quotation.quoteNo}`} onClose={onClose}>
      {/* Quotation Meta */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4 text-primaryBlue">
        <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Quote No:</span>
          <span>{quotation.quoteNo}</span>
        </div>
        <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Date:</span>
          <span>{new Date(quotation.quoteDate).toLocaleDateString()}</span>
        </div>
        <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Client:</span>
          <span>{quotation.quoteTo}</span>
        </div>
        <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Validity (days):</span>
          <span>{quotation.validityDays || "-"}</span>
        </div>
         <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Delivery Time:</span>
          <span>{quotation.deliveryDays || "-"}</span>
        </div>
        <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Status:</span>
          <span>{quotation.status}</span>
        </div>
        <div className="flex justify-between p-2 rounded-md bg-blue-100">
          <span className="font-semibold">Discount %:</span>
          <span>{quotation.discountPercent ?? 0}%</span>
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
            {quotation.items.map((item, idx) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="border px-2 py-1 text-center">{idx + 1}</td>
                <td className="border px-2 py-1 break-words whitespace-normal">
                  {item.description || "-"}
                </td>
                <td className="border px-2 py-1 text-center">
                  {item.quantity}
                </td>
                <td className="border px-2 py-1 text-center">{item.unit}</td>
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
      <div className="mt-4 text-right text-gray-800">
        <p>
          <span className="font-semibold">Subtotal:</span> PKR{" "}
          {quotation.subtotal?.toLocaleString()}
        </p>
        <p>
          <span className="font-semibold">
            Discount ({quotation.discountPercent ?? 0}%):
          </span>{" "}
          PKR {quotation.discountAmount?.toLocaleString()}
        </p>
        <p className="font-semibold text-lg">
          Grand Total: PKR {quotation.grandTotal?.toLocaleString()}
        </p>
      </div>

      <div className="flex justify-end mt-4">
        <button
          className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          onClick={onClose}
        >
          Close
        </button>
      </div>
    </Modal>
  );
}