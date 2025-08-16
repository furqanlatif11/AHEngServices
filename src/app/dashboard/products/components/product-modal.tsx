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
  product?: Product; // optional for edit mode
  onSuccess?: () => void | Promise<void>; // <-- Add this line
}

const LOCATION_OPTIONS = [
  "OR1S1",
  "OR1S2",
  "OR2S1",
  "WS1S1",
  "WS1S2",
  "Custom",
];
const CONDITION_OPTIONS = ["New", "Used", "Refurbished", "Faulty"];

export default function AddProductModal({ onClose, product }: Props) {
  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [supplier, setSupplier] = useState("");
  const [location, setLocation] = useState(LOCATION_OPTIONS[0]);
  const [customLocation, setCustomLocation] = useState("");
  const [condition, setCondition] = useState(CONDITION_OPTIONS[0]);
  const [inStock, setInStock] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [modalMessage, setModalMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  // Fill form if editing
  useEffect(() => {
    if (product) {
      setName(product.name);
      setCategory(product.category || "");
      setPrice(product.price.toString());
      setDescription(product.description || "");
      setSupplier(product.supplier || "");
      setLocation(
        LOCATION_OPTIONS.includes(product.location || "")
          ? product.location!
          : "Custom"
      );
      setCustomLocation(
        !LOCATION_OPTIONS.includes(product.location || "")
          ? product.location || ""
          : ""
      );
      setCondition(product.condition || CONDITION_OPTIONS[0]);
      setInStock(product.inStock);
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Validate required fields
    if (!name.trim()) {
      setModalMessage({ type: "error", text: "Product name is required" });
      setIsSubmitting(false);
      return;
    }

    const parsedPrice = parseFloat(price);
    if (isNaN(parsedPrice)) {
      setModalMessage({ type: "error", text: "Please enter a valid price" });
      setIsSubmitting(false);
      return;
    }

    try {
      const res = await fetch(
        product ? `/api/products/${product.id}` : "/api/products",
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
        error: "Server returned invalid response",
      }));

      if (!res.ok) {
        setModalMessage({ type: "error", text: data?.error || res.statusText });
      } else {
        setModalMessage({
          type: "success",
          text: product
            ? "Product updated successfully!"
            : "Product added successfully!",
        });
        // Clear form only if adding new product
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

        // Auto close modal after 1.5s
        setTimeout(() => {
          setModalMessage(null);
          onClose();
        }, 1500);
      }
    } catch (error) {
      console.error("Error submitting product:", error);
      setModalMessage({ type: "error", text: "Something went wrong" });
    }

    setIsSubmitting(false);
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 z-50 p-4">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-5xl h-[80vh] overflow-auto">
        {/* Header */}
        <div className="flex justify-between items-center bg-blue-600 text-white p-6 rounded-t-3xl">
          <h2 className="text-3xl font-bold">
            {product ? "Edit Product" : "Add Product"}
          </h2>
          <button
            onClick={onClose}
            className="text-white text-xl font-bold hover:text-gray-200"
          >
            &times;
          </button>
        </div>

        {/* Success/Error Modal */}
        {modalMessage && (
          <div
            className={`p-4 text-center font-medium ${
              modalMessage.type === "success"
                ? "bg-green-100 text-green-800"
                : "bg-red-100 text-red-800"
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
          {/* Left Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1 font-medium">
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
            <div>
              <label className="block text-gray-600 mb-1 font-medium">
                Category
              </label>
              <input
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1 font-medium">
                Price <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
            <div>
              <label className="block text-gray-600 mb-1 font-medium">
                Supplier
              </label>
              <input
                type="text"
                value={supplier}
                onChange={(e) => setSupplier(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <div>
              <label className="block text-gray-600 mb-1 font-medium">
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
              <label className="block text-gray-600 mb-1 font-medium">
                Condition
              </label>
              <select
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500"
              >
                {CONDITION_OPTIONS.map((cond) => (
                  <option key={cond} value={cond}>
                    {cond}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text                -gray-600 mb-1 font-medium">
                Description
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full border px-4 py-2 rounded-lg focus:ring-2 focus:ring-blue-500 h-32 resize-none"
              />
            </div>
            <div className="flex items-center gap-4 mt-2">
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
          </div>

          {/* Submit Button */}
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
