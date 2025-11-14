"use client";

import React, { useState } from "react";

interface CustomQuoteFormProps {
  onClose: () => void;
}

const inputBase =
  "w-full px-3 py-2 border border-gray-300 rounded-lg bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition";

const CustomQuoteForm: React.FC<CustomQuoteFormProps> = ({ onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    productType: "",
    quantity: "",
    message: "",
    file: null as File | null,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Valid email is required.";
    if (!formData.phone.trim() || !/^[0-9+\s-]{7,15}$/.test(formData.phone))
      newErrors.phone = "Valid phone number is required.";
    if (!formData.productType.trim()) newErrors.productType = "Product type is required.";
    if (!formData.quantity.trim() || isNaN(Number(formData.quantity)))
      newErrors.quantity = "Valid quantity is required.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;
    if (name === "file" && files) {
      setFormData({ ...formData, file: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    console.log("Form submitted", formData);
    alert("Custom quote submitted!");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[101] bg-black/40 backdrop-blur-sm flex items-center justify-center px-4">
      {/* MODAL */}
      <div className="bg-white w-full max-w-3xl rounded-xl border border-gray-200 shadow-sm p-8 relative animate-slideUp">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-gray-700 transition text-xl"
        >
          ✕
        </button>

        {/* HEADER */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-semibold text-gray-900">
            Request a Custom Quotation
          </h2>
          <div className="w-16 h-1 bg-blue-600 mx-auto mt-2 rounded-full" />
        </div>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* Row 1 */}
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <input
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                className={inputBase}
              />
              {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}
            </div>

            <div>
              <input
                name="email"
                type="email"
                placeholder="Email *"
                value={formData.email}
                onChange={handleChange}
                className={inputBase}
              />
              {errors.email && <p className="text-red-500 text-sm">{errors.email}</p>}
            </div>

            <div>
              <input
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                className={inputBase}
              />
              {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              name="company"
              placeholder="Company (optional)"
              value={formData.company}
              onChange={handleChange}
              className={inputBase}
            />

            <div>
              <input
                name="productType"
                placeholder="Product Type *"
                value={formData.productType}
                onChange={handleChange}
                className={inputBase}
              />
              {errors.productType && (
                <p className="text-red-500 text-sm">{errors.productType}</p>
              )}
            </div>

            <div>
              <input
                name="quantity"
                placeholder="Quantity *"
                value={formData.quantity}
                onChange={handleChange}
                className={inputBase}
              />
              {errors.quantity && (
                <p className="text-red-500 text-sm">{errors.quantity}</p>
              )}
            </div>
          </div>

          {/* Message */}
          <textarea
            name="message"
            rows={4}
            placeholder="Message / Additional Details"
            value={formData.message}
            onChange={handleChange}
            className={inputBase}
          />

          {/* File Upload */}
          <div>
            <label className="block text-sm text-gray-700 mb-1">
              Upload File (optional)
            </label>
            <input
              type="file"
              name="file"
              accept=".pdf,.jpg,.png,.doc,.docx"
              onChange={handleChange}
              className={inputBase}
            />
          </div>

          {/* ACTION BUTTONS */}
          <div className="flex justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg border border-gray-300 text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
              Submit Request
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CustomQuoteForm;
