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
import { Product } from "@/types/products"


interface ViewProductModalProps {
  product: Product;
  onClose: () => void;
}

export default function ViewProductModal({
  product,
  onClose,
}: ViewProductModalProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.2 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="product-details-title"
        className="flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-xl"
      >
        <div className="flex items-center justify-between border-b border-line px-5 py-4 sm:px-6">
          <h2 id="product-details-title" className="text-lg font-semibold text-text">
            Product Details
          </h2>
          <button
            onClick={onClose}
            type="button"
            aria-label="Close product details"
            className="rounded-lg p-2 text-muted transition-colors hover:bg-canvas hover:text-text"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="min-h-0 min-w-0 flex-1 space-y-6 overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-brand text-2xl font-bold text-white">
              {product.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-text">
                {product.name}
              </h3>
              <div className="mt-1 flex flex-wrap items-center gap-3">
                <span className="text-lg font-semibold text-brand">
                  PKR {product.price.toLocaleString()}
                </span>
                {product.inStock ? (
                  <span className="inline-flex items-center gap-2 rounded-full border border-success/20 bg-success/10 px-3 py-1 text-xs font-medium text-success">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    In Stock
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-2 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-medium text-rose-700">
                    <span className="h-2 w-2 rounded-full bg-rose-500" />
                    Out of Stock
                  </span>
                )}
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <InfoItem
              icon={<Tag className="h-4 w-4 text-brand" />}
              label="Category"
              value={product.category || "Uncategorized"}
            />
            <InfoItem
              icon={<MapPin className="h-4 w-4 text-brand" />}
              label="Location"
              value={product.location || "Not specified"}
            />
            <InfoItem
              icon={<User className="h-4 w-4 text-brand" />}
              label="Supplier"
              value={product.supplier || "Not specified"}
            />
            <InfoItem
              icon={<Layers className="h-4 w-4 text-brand" />}
              label="Condition"
              value={product.condition || "Not specified"}
            />
            <InfoItem
              icon={<DollarSign className="h-4 w-4 text-brand" />}
              label="Stock Status"
              value={product.inStock ? "Available" : "Out of Stock"}
            />
            <InfoItem
              icon={<Package className="h-4 w-4 text-brand" />}
              label="Product ID"
              value={product.id}
              mono
            />
          </div>

          {product.description && (
            <div className="border-t border-line pt-4">
              <h4 className="mb-2 flex items-center gap-2 text-base font-semibold text-text">
                <Info className="h-4 w-4 text-muted" />
                Description
              </h4>
              <p className="whitespace-pre-line text-sm leading-relaxed text-muted">
                {product.description}
              </p>
            </div>
          )}
        </div>

        <div className="flex justify-end border-t border-line bg-canvas px-5 py-4 sm:px-6">
          <button
            onClick={onClose}
            type="button"
            className="h-10 rounded-lg bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand/90"
          >
            Close
          </button>
        </div>
      </motion.div>
    </div>
  );
}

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
    <div className="flex min-w-0 items-start gap-3 rounded-xl border border-line bg-canvas p-3.5">
      <div className="rounded-md border border-line bg-surface p-2">
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs font-medium text-muted">{label}</p>
        <p
          className={`break-words text-[15px] font-semibold text-text ${
            mono ? "font-mono" : ""
          }`}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
