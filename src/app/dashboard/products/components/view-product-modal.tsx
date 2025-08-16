"use client";

import { X } from "lucide-react";

export interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  description?: string;
  supplier?: string;
  location?: string;
  condition?: string;
  inStock: boolean;
}

interface Props {
  product: Product;
  onClose: () => void;
}

export default function ViewProductModal({ product, onClose }: Props) {
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-3xl max-h-[80vh] overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center bg-blue-600 text-white rounded-t-3xl p-6">
          <h2 className="text-2xl font-bold">Product Details</h2>
          <button onClick={onClose} className="text-white hover:text-gray-200">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-4">
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Name:</span> {product.name}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Category:</span> {product.category || "-"}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Price:</span> ${product.price.toFixed(2)}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Supplier:</span> {product.supplier || "-"}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Location:</span> {product.location || "-"}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Condition:</span> {product.condition || "-"}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">In Stock:</span> {product.inStock ? "Yes" : "No"}
          </div>
          <div className="border-2 border-gray-200 p-4 rounded-lg">
            <span className="font-semibold">Description:</span>
            <p className="mt-1 whitespace-pre-wrap">{product.description || "-"}</p>
          </div>
        </div>

        <div className="p-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
