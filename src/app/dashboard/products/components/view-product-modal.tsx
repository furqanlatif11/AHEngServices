"use client";

import {
  X,
  Package,
  MapPin,
  User,
  Tag,
  Info,
  DollarSign,
  Layers,
} from "lucide-react";
import { motion } from "framer-motion";

interface Product {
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

interface ViewProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ViewProductModal({
  product,
  onClose,
}: ViewProductModalProps) {
  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl overflow-hidden border border-gray-200"
      >
        {/* Header */}
        <div className="relative px-6 py-5 border-b border-gray-100 bg-white">
          <h2 className="text-xl font-semibold text-gray-900">
            Product Details
          </h2>
          <button
            onClick={onClose}
            className="absolute right-4 top-4 p-2 rounded-lg hover:bg-gray-100 transition"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        {/* Main Content */}
        <div className="p-6 overflow-y-auto min-w-full  max-h-[80vh] space-y-6">
          {/* Product Summary */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <div className="flex-shrink-0 w-16 h-16 rounded-xl bg-blue-600 flex items-center justify-center text-white text-2xl font-bold">
              {product.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-gray-900">
                {product.name}
              </h3>
              <div className="flex flex-wrap items-center gap-3 mt-1">
                <span className="text-lg font-semibold text-blue-600">
                  PKR {product.price.toLocaleString()}
                </span>
                {product.inStock ? (
                  <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-green-700 bg-green-100 border border-green-200 rounded-full">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 px-3 py-1 text-xs font-medium text-red-700 bg-red-100 border border-red-200 rounded-full">
                    <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    Out of Stock
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <InfoItem
              icon={<Tag className="h-4 w-4 text-blue-600" />}
              label="Category"
              value={product.category || "Uncategorized"}
            />
            <InfoItem
              icon={<MapPin className="h-4 w-4 text-blue-600" />}
              label="Location"
              value={product.location || "Not specified"}
            />
            <InfoItem
              icon={<User className="h-4 w-4 text-blue-600" />}
              label="Supplier"
              value={product.supplier || "Not specified"}
            />
            <InfoItem
              icon={<Layers className="h-4 w-4 text-blue-600" />}
              label="Condition"
              value={product.condition || "Not specified"}
            />
            <InfoItem
              icon={<DollarSign className="h-4 w-4 text-blue-600" />}
              label="Stock Status"
              value={product.inStock ? "Available" : "Out of Stock"}
            />
            <InfoItem
              icon={<Package className="h-4 w-4 text-blue-600" />}
              label="Product ID"
              value={product.id}
              mono
            />
          </div>

          {/* Description */}
          {product.description && (
            <div className="pt-4 border-t border-gray-100">
              <h4 className="text-base font-semibold text-gray-900 mb-2 flex items-center gap-2">
                <Info className="h-4 w-4 text-gray-600" />
                Description
              </h4>
              <p className="text-gray-700 leading-relaxed text-sm whitespace-pre-line">
                {product.description}
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="flex justify-end border-t border-gray-100 px-6 py-4 bg-gray-50">
          <button
            onClick={onClose}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Reusable Info Item ─────────────────────────── */
function InfoItem({
  icon,
  label,
  value,
  mono = false,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  mono?: boolean;
}) {
  return (
    <div className="flex items-start gap-3 p-3.5 rounded-lg bg-gray-50 border border-gray-100">
      <div className="p-2 bg-white rounded-md border border-gray-200">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium text-gray-500">{label}</p>
        <p
          className={`text-[15px] font-semibold text-gray-900 ${
            mono ? "font-mono" : ""
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
