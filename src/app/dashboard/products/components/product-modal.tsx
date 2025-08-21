"use client";

import { useState, useEffect } from "react";

interface Product {
  id: string;
  name: string;
  category?: string | null;
  price: number;
  description?: string | null;
  supplier?: string | null;
  location?: string | null;
  condition?: string | null;
  inStock: boolean;
}

interface Props {
  onClose: () => void;
  product?: Product; // edit mode if provided
  onSuccess?: () => void | Promise<void>; // callback after success
}

const LOCATION_OPTIONS = ["OR1S1", "OR1S2", "OR2S1", "WS1S1", "WS1S2", "None","Custom"];
const CONDITION_OPTIONS = ["New", "Used", "Refurbished", "Faulty"];

export default function AddProductModal({ onClose, product, onSuccess }: Props) {
  // form state
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [supplier, setSupplier] = useState("");
  const [location, setLocation] = useState(LOCATION_OPTIONS[0]);
  const [customLocation, setCustomLocation] = useState("");
  const [condition, setCondition] = useState(CONDITION_OPTIONS[0]);
  const [inStock, setInStock] = useState(true);

  // ui state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalMessage, setModalMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // preload values in edit mode
  useEffect(() => {
    if (!product) return;
    setName(product.name);
    setCategory(product.category ?? "");
    setPrice(product.price.toString());
    setDescription(product.description ?? "");
    setSupplier(product.supplier ?? "");
    if (product.location && LOCATION_OPTIONS.includes(product.location)) {
      setLocation(product.location);
      setCustomLocation("");
    } else {
      setLocation("Custom");
      setCustomLocation(product.location ?? "");
    }
    setCondition(product.condition ?? CONDITION_OPTIONS[0]);
    setInStock(product.inStock);
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // validation
    if (!name.trim()) {
      setModalMessage({ type: "error", text: "Product name is required" });
      setIsSubmitting(false);
      return;
    }
    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice) || parsedPrice < 0) {
      setModalMessage({ type: "error", text: "Enter a valid price" });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch(
        product ? `/api/products/${product.id}` : "/api/products/create",
        {
          method: product ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: name.trim(),
            category: category?.trim() || null,
            price: parsedPrice,
            description: description?.trim() || null,
            supplier: supplier?.trim() || null,
            location:
              location === "Custom" ? customLocation.trim() || null : location,
            condition: condition || null,
            inStock,
          }),
        }
      );

      const data = await res.json().catch(() => ({
        error: "Invalid server response",
      }));

      if (!res.ok) {
        setModalMessage({ type: "error", text: data.error || res.statusText });
      } else {
        setModalMessage({
          type: "success",
          text: product
            ? "Product updated successfully!"
            : "Product added successfully!",
        });

        // reset if adding
        if (!product) {
          setName("");
          setCategory("");
          setPrice("");
          setDescription("");
          setSupplier("");
          setLocation(LOCATION_OPTIONS[0]);
          setCustomLocation("");
          setCondition(CONDITION_OPTIONS[0]);
          setInStock(true);
        }

        // auto close after delay
        setTimeout(() => {
          setModalMessage(null);
          onClose();
          onSuccess?.();
        }, 1500);
      }
    } catch (err) {
      console.error("Error:", err);
      setModalMessage({ type: "error", text: "Something went wrong" });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl h-[80vh] overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center bg-blue-600 text-white p-6 rounded-t-3xl">
          <h2 className="text-2xl font-bold">
            {product ? "Edit Product" : "Add Product"}
          </h2>
          <button
            onClick={onClose}
            className="text-white text-2xl font-bold hover:text-gray-200"
          >
            &times;
          </button>
        </div>

        {/* Notification */}
        {modalMessage && (
          <div
            className={`p-4 text-center font-medium ${
              modalMessage.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {modalMessage.text}
          </div>
        )}

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="p-6 grid grid-cols-2 gap-6 min-h-[60vh]"
        >
          {/* Left column */}
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Product Name <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-600 font-medium mb-1">
                  Category
                </label>
                <input
                  type="text"
                placeholder="Gauges, Valves, Transmitters, etc."
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-gray-600 font-medium mb-1">
                  Price <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Sourced From
              </label>
              <input
                type="text"
                value={supplier}
                placeholder="Market, In Stock, Supplier Name, etc."
                onChange={(e) => setSupplier(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Location
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {LOCATION_OPTIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
              {location === "Custom" && (
                <input
                  type="text"
                  placeholder="Custom location"
                  value={customLocation}
                  onChange={(e) => setCustomLocation(e.target.value)}
                  className="mt-2 w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              )}
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {CONDITION_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-gray-600 font-medium mb-1">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 h-32 resize-none"
                placeholder="Detailed description of the product"
              />
            </div>
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="accent-blue-500"
              />
              In Stock
            </label>
          </div>

          {/* Actions */}
          <div className="col-span-2 flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 rounded-lg border hover:bg-gray-50 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-6 py-3 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition flex items-center gap-2 ${
                isSubmitting ? "opacity-70 cursor-not-allowed" : ""
              }`}
            >
              {isSubmitting
                ? product
                  ? "Updating..."
                  : "Adding..."
                : product
                ? "Update Product"
                : "Add Product"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
