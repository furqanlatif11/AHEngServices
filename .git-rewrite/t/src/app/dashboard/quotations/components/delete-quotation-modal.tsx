"use client";

import { Quotation } from "@/types/quotation";
import Modal from "./modal";

interface DeleteQuotationModalProps {
  quotation: Quotation;
  onClose: () => void;
  onDelete: (id: string) => void;
}

export default function DeleteQuotationModal({
  quotation,
  onClose,
  onDelete,
}: DeleteQuotationModalProps) {
  return (
    <Modal title="Delete Quotation" onClose={onClose}>
      <div className="text-center">
        <p className="mb-4">
          Are you sure you want to delete quotation{" "}
          <b className="text-red-600">{quotation.quoteNo}</b>?
        </p>
        <p className="text-sm text-gray-600 mb-6">
          This action cannot be undone.
        </p>
        <div className="flex justify-center gap-2">
          <button
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
            onClick={() => onDelete(quotation.id)}
          >
            Delete
          </button>
        </div>
      </div>
    </Modal>
  );
}