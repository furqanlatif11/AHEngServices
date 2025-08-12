"use client";

import React, { useState } from "react";
import type { Product } from "../../_components/products";

interface QuoteRequestModalProps {
  showModal: boolean;
  selectedProduct: Product;
  closeModal: () => void;
}

const inputStyle =
  "w-full px-4 py-2 border border-gray-300 rounded-lg text-black focus:outline-none focus:ring-2 focus:ring-blue-500";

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
    formDataToSend.append("formType", "quote");
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("company", formData.company);
    formDataToSend.append("product", selectedProduct.name);
    formDataToSend.append("quantity", formData.quantity);
    formDataToSend.append("message", formData.message);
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
        message: data.message || "Quote request sent successfully!",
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
    } catch (err: unknown) {
      let errorMessage = "Something went wrong";
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      setFeedback({
        type: "error",
        message: errorMessage,
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 flex items-center justify-center px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quoteModalTitle"
        className="bg-white w-full max-w-3xl rounded-xl shadow-lg p-6 relative"
      >
        <h2
          id="quoteModalTitle"
          className="text-2xl font-semibold mb-4 text-white bg-primaryBlue p-2 rounded-md"
        >
          Request a Quote – {selectedProduct.name}
        </h2>

        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Contact Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className={inputStyle}
              value={formData.name}
              onChange={handleChange}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className={inputStyle}
              value={formData.phone}
              onChange={handleChange}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className={inputStyle}
              value={formData.email}
              onChange={handleChange}
            />
          </div>

          {/* Company & Product */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              name="company"
              placeholder="Company Name (optional)"
              className={inputStyle}
              value={formData.company}
              onChange={handleChange}
            />
            <input
              type="text"
              name="product"
              value={selectedProduct.name}
              readOnly
              className={`${inputStyle} text-gray-500 cursor-not-allowed`}
            />
            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              required
              min="1"
              className={inputStyle}
              value={formData.quantity}
              onChange={handleChange}
            />
          </div>

          {/* File Upload */}
          <div>
            <label htmlFor="attachment" className="block text-gray-700 mb-1">
              Upload File (optional)
            </label>
            <input
              type="file"
              name="attachment"
              id="attachment"
              accept="image/*,application/pdf"
              className={inputStyle}
              onChange={handleFileChange}
            />
          </div>

          {/* Message */}
          <textarea
            name="message"
            rows={4}
            placeholder="Your Inquiry"
            className={inputStyle}
            value={formData.message}
            onChange={handleChange}
          ></textarea>

          {/* Submit */}
          <div className="flex gap-4">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-blue-600 text-white py-3 rounded-full  hover:bg-blue-700 transition disabled:opacity-50"
            >
              {isSubmitting ? "Submitting..." : "Submit Inquiry"}
            </button>
            <button
              type="button"
              onClick={closeModal}
              className="w-1/4 bg-red-600 text-white py-3 rounded-full hover:bg-red-700 transition"
            >
              Close
            </button>
          </div>
        </form>

        {/* Feedback */}
        {feedback && (
          <div
            className={`mt-4 text-center p-2 rounded-md ${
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
