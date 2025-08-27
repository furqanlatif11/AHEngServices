"use client";

import {
  X,
  Package,
  Tag,
  DollarSign,
  MapPin,
  Factory,
  Layers,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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
    <AnimatePresence>
      <motion.div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.15 }}
      >
        <motion.div
          className="bg-white rounded-lg w-full max-w-xl max-h-[85vh] flex flex-col border border-gray-200"
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center px-5 py-3 border-b">
            <h2 className="text-lg font-semibold flex items-center gap-2 text-gray-800">
              <Package className="h-5 w-5 text-blue-600" />
              Product Details
            </h2>
            <button
              onClick={onClose}
              className="text-gray-500 hover:text-gray-700 transition"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-5 space-y-4 overflow-y-auto text-sm">
            <InfoCard label="Name" value={product.name} icon={<Tag />} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InfoCard label="Category" value={product.category || "-"} icon={<Layers />} />
              <InfoCard label="Price" value={`$${product.price.toFixed(2)}`} icon={<DollarSign />} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InfoCard label="Supplier" value={product.supplier || "-"} icon={<Factory />} />
              <InfoCard label="Location" value={product.location || "-"} icon={<MapPin />} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <InfoCard label="Condition" value={product.condition || "-"} />
              <InfoCard label="In Stock" value={product.inStock ? "Available" : "Out of stock"} />
            </div>

            {product.description && (
              <div className="p-3 rounded border bg-gray-50">
                <span className="block text-gray-500 text-xs font-medium mb-1">Description</span>
                <p className="text-gray-700 leading-relaxed whitespace-pre-line break-words">
                  {product.description}
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="p-4 flex justify-end border-t">
            <button
              onClick={onClose}
              className="px-5 py-2 text-sm font-medium bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}

function InfoCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-2 p-3 rounded border bg-white">
      {icon && <div className="text-blue-600">{icon}</div>}
      <div>
        <span className="block text-xs text-gray-500">{label}</span>
        <span className="text-gray-800 font-medium">{value}</span>
      </div>
    </div>
  );
}
