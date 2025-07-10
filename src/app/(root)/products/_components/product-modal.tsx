"use client";
import React, { useState } from "react";
import { Product } from "@/app/(root)/_components/products";
import { useEffect } from "react";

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
  // 🛠️ First declare all your states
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
  const [responseMessage, setResponseMessage] = useState("");

  // 🛠️ THEN early return
  if (!showModal || !selectedProduct) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setAttachment(e.target.files[0]);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);

    const formDataToSend = new FormData();
    formDataToSend.append("formType", "quote");
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("phone", formData.phone);
    formDataToSend.append("company", formData.company);
    formDataToSend.append("product", selectedProduct?.name || "");
    formDataToSend.append("quantity", formData.quantity);
    formDataToSend.append("message", formData.message);
    if (attachment) {
      formDataToSend.append("attachment", attachment);
    }

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        setResponseMessage("Your message has been sent successfully!");
      } else {
        setResponseMessage("There was an error sending your message.");
      }
    } catch (error) {
      console.error("Form submission error:", error);
      setResponseMessage("An unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  useEffect(() => {
    if (showModal) {
      document.body.classList.add("modal-open");
    } else {
      document.body.classList.remove("modal-open");
    }

    return () => {
      document.body.classList.remove("modal-open"); // Cleanup
    };
  }, [showModal]);

  return (
    <div className="fixed inset-0 backdrop-blur-sm bg-opacity-50 z-50 flex items-center justify-center px-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="quoteModalTitle"
        className="bg-secondaryBlue w-full max-w-3xl rounded-xl shadow-lg p-6 relative"
      >
        <button
          className="absolute top-2 right-3 text-gray-500 hover:text-black text-xl font-bold"
          onClick={closeModal}
        >
          &times;
        </button>
        <h2 className="text-2xl font-semibold mb-4 text-primaryBlue">
          Request a Quote – {selectedProduct.name}
        </h2>

        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              required
              className={inputStyle}
              onChange={handleChange}
              value={formData.name}
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              required
              className={inputStyle}
              onChange={handleChange}
              value={formData.phone}
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              required
              className={inputStyle}
              onChange={handleChange}
              value={formData.email}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              name="company"
              placeholder="Company Name (optional)"
              className={inputStyle}
              onChange={handleChange}
              value={formData.company}
            />
            <input
              type="text"
              name="product"
              value={selectedProduct.name}
              readOnly
              className={`${inputStyle}  text-black cursor-not-allowed`}
            />

            <input
              type="number"
              name="quantity"
              placeholder="Quantity"
              required
              className={inputStyle}
              onChange={handleChange}
              value={formData.quantity}
            />
          </div>

          <div>
            <label htmlFor="attachment" className="text-gray-400">
              Upload File (for multiple items)
            </label>
            <input
              type="file"
              name="attachment"
              accept="image/*,application/pdf"
              className={inputStyle}
              onChange={handleFileChange}
            />
          </div>

          <textarea
            name="message"
            rows={4}
            placeholder="Your Inquiry"
            className={inputStyle}
            onChange={handleChange}
            value={formData.message}
          ></textarea>

          {/* ✅ BUTTON */}
          <button
            type="button"
            className="w-full bg-blue-600 text-white py-3 rounded-md font-semibold hover:bg-blue-700 transition"
            onClick={handleSubmit}
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit"}
          </button>
        </div>

        {responseMessage && (
          <div className="mt-4 text-center text-green-500 bg-green-100 p-2 rounded-md">
            <p>{responseMessage}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default QuoteRequestModal;
