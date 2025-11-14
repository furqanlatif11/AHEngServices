"use client";

import React, { useState } from "react";
import type { Product } from "../../_components/products";

interface QuoteRequestModalProps {
  showModal: boolean;
  selectedProduct: Product | null;
  closeModal: () => void;
}

const inputBase =
  "w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition";

const QuoteRequestModal: React.FC<QuoteRequestModalProps> = ({
  showModal,
  selectedProduct,
  closeModal,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    quantity: "",
    message: "",
  });
  const [attachment, setAttachment] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  if (!showModal || !selectedProduct) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFeedback(null);

    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) =>
      formDataToSend.append(key, value)
    );

    formDataToSend.append("formType", "quote");
    formDataToSend.append("product", selectedProduct.name);

    if (attachment) {
      formDataToSend.append("attachment", attachment);
    }

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        body: formDataToSend,
      });
      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Failed to submit request");

      setFeedback({
        type: "success",
        message: "Quote request sent successfully!",
      });

      setFormData({
        name: "",
        email: "",
        phone: "",
        company: "",
        quantity: "",
        message: "",
      });
      setAttachment(null);
    } catch (err) {
      let errorMessage = "Something went wrong";
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setFeedback({ type: "error", message: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[101] bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-3xl rounded-xl border border-gray-200 shadow-sm p-6 relative animate-fadeIn">
        {/* HEADER */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900">
            Request a Quote
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Product:{" "}
            <span className="font-medium text-gray-700">
              {selectedProduct.name}
            </span>
          </p>
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Contact Fields */}
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              name="name"
              placeholder="Full Name *"
              required
              className={inputBase}
              value={formData.name}
              onChange={handleChange}
            />
            <input
              name="phone"
              placeholder="Phone *"
              required
              className={inputBase}
              value={formData.phone}
              onChange={handleChange}
            />
            <input
              name="email"
              type="email"
              placeholder="Email *"
              required
              className={inputBase}
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Company & Product Info */}
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              name="company"
              placeholder="Company (optional)"
              className={inputBase}
              value={formData.company}
              onChange={handleChange}
            />
            <input
              name="product"
              value={selectedProduct.name}
              readOnly
              className={`${inputBase} bg-gray-100 text-gray-500 cursor-not-allowed`}
            />
            <input
              name="quantity"
              type="number"
              placeholder="Quantity *"
              min={1}
              required
              className={inputBase}
              value={formData.quantity}
              onChange={handleChange}
            />
          </div>

          {/* File Upload */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Add Attachment (optional)
            </label>
            <input
              type="file"
              accept="image/*,.pdf"
              onChange={handleFileChange}
              className={inputBase}
            />
          </div>

          {/* Message */}
          <textarea
            name="message"
            rows={4}
            placeholder="Message / Additional Details"
            className={inputBase}
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          {/* Submit + Close */}
          <div className="flex gap-3 justify-end">
            <button
              type="button"
              onClick={closeModal}
              className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={isSubmitting}
              className="
                px-6 py-2.5 rounded-lg 
                bg-blue-600 text-white 
                hover:bg-blue-700 
                disabled:opacity-50
                transition
              "
            >
              {isSubmitting ? "Submitting..." : "Send Request"}
            </button>
          </div>
        </form>

        {/* Feedback */}
        {feedback && (
          <div
            className={`mt-4 p-2 text-sm rounded-md ${
              feedback.type === "success"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {feedback.message}
          </div>
        )}
      </div>
    </div>
  );
};

export default QuoteRequestModal;
