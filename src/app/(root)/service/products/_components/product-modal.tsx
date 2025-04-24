"use client";
import React from "react";
import { Product } from "@/app/(root)/_components/products"; // Adjust as needed

interface QuoteRequestModalProps {
  showModal: boolean;
  selectedProduct?: Product | null;
  closeModal: () => void;
}

const inputStyle =
  "w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500";

const QuoteRequestModal: React.FC<QuoteRequestModalProps> = ({
  showModal,
  selectedProduct,
  closeModal,
}) => {
  if (!showModal || !selectedProduct) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quoteModalTitle"
        className="bg-white w-full max-w-lg rounded-xl shadow-lg p-6 relative"
      >
        <button
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
          onClick={closeModal}
        >
          &times;
        </button>
        <h2 className="text-2xl font-semibold mb-4">
          Request a Quote – {selectedProduct.name}
        </h2>
        <form className="space-y-4">
        <input type="hidden" name="formType" value="quote" />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className={inputStyle}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className={inputStyle}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className={inputStyle}
            />
            <input
              type="text"
              name="company"
              placeholder="Company Name (optional)"
              className={inputStyle}
            />
          </div>

          <input
            type="text"
            name="product"
            value={selectedProduct.name}
            readOnly
            className={`${inputStyle} bg-gray-100 cursor-not-allowed`}
          />

          <input
            type="number"
            name="quantity"
            placeholder="Quantity"
            required
            className={inputStyle}
          />

          <input
            type="file"
            name="attachment"
            accept="image/*,application/pdf"
            className={inputStyle}
          />

          <textarea
            name="message"
            rows={4}
            placeholder="Your Inquiry"
            className={inputStyle}
          ></textarea>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 rounded-lg transition"
          >
            Submit Quote Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default QuoteRequestModal;
