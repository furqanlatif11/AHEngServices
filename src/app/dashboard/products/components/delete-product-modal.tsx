"use client";

import { X, Trash2 } from "lucide-react";

interface Props {
  productName: string;
  onConfirm: () => void;
  onClose: () => void;
}

export default function DeleteProductModal({ productName, onConfirm, onClose }: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden">
        {/* Header */}
        <div className="flex justify-between items-center bg-red-600 text-white p-4 rounded-t-2xl">
          <h2 className="text-xl font-bold">Confirm Delete</h2>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 text-center space-y-4">
          <Trash2 className="mx-auto h-10 w-10 text-red-600" />
          <p className="text-gray-700">
            Are you sure you want to delete <span className="font-semibold">{productName}</span>?
          </p>
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3 p-4 border-t">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border hover:bg-gray-50 transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
