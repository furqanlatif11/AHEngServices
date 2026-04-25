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
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
      >
        <motion.div
          className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-hidden flex flex-col"
          initial={{ y: 50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 50, opacity: 0 }}
          transition={{ type: "spring", damping: 25, stiffness: 300 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-5">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <Package className="h-6 w-6" />
              Product Details
            </h2>
            <button
              onClick={onClose}
              className="text-white hover:text-gray-200 transition"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6 overflow-y-auto">
            {/* Name (full width) */}
            <InfoCard label="Name" value={product.name} icon={<Tag />} />

            {/* Category + Price in one row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                label="Category"
                value={product.category || "-"}
                icon={<Layers />}
              />
              <InfoCard
                label="Price"
                value={`$${product.price.toFixed(2)}`}
                icon={<DollarSign />}
              />
            </div>

            {/* Supplier + Location in one row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                label="Supplier"
                value={product.supplier || "-"}
                icon={<Factory />}
              />
              <InfoCard
                label="Location"
                value={product.location || "-"}
                icon={<MapPin />}
              />
            </div>

            {/* Condition + Stock in one row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InfoCard
                label="Condition"
                value={product.condition || "-"}
              />
              <InfoCard
                label="In Stock"
                value={product.inStock ? "Yes ✅" : "No ❌"}
              />
            </div>

            {/* Description (full width) */}
            <div className="p-4 rounded-xl border border-gray-200 bg-gray-50 hover:shadow-md transition">
              <span className="block font-semibold text-gray-700 mb-1">
                Description:
              </span>
              <p className="text-gray-600 whitespace-pre-wrap leading-relaxed">
                {product.description || "-"}
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="p-6 flex justify-end border-t bg-gray-50">
            <button
              onClick={onClose}
              className="px-6 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg shadow hover:shadow-md hover:from-blue-700 hover:to-indigo-700 transition"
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
    <div className="flex items-start gap-3 p-4 rounded-xl border border-gray-200 bg-white shadow-sm hover:shadow-md transition">
      {icon && <div className="text-blue-600 mt-1">{icon}</div>}
      <div>
        <span className="block text-sm text-gray-500">{label}</span>
        <span className="text-gray-800 font-medium">{value}</span>
      </div>
    </div>
  );
}
