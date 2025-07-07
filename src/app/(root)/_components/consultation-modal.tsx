"use cleint";
import React, { useState, useEffect } from "react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    query: "",
    file: null as File | null,
  });

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden"; // Lock body scroll
    } else {
      document.body.style.overflow = "auto"; // Unlock body scroll
    }
    return () => {
      document.body.style.overflow = "auto"; // Clean up to ensure scrolling is re-enabled on component unmount
    };
  }, [isOpen]);

  if (!isOpen) return null; // Don't render if modal is not open

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
  //   if (e.target.files) {
  //     setFormData({ ...formData, file: e.target.files[0] });
  //   }
  // };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    onClose(); // Close modal after submission
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-2xl w-full relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-lg"
        >
          &times;
        </button>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">
          Request a Consultation
        </h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex flex-col md:flex-row gap-2 w-full">
            <div className="w-full">
              <label className="text-gray-700 block text-sm font-medium">
                Full Name
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded mt-1"
                placeholder="Enter your name"
              />
            </div>
            <div className="w-full">
              <label className="text-gray-700 block text-sm font-medium">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full p-2 border rounded mt-1"
                placeholder="Enter your email"
              />
            </div>
          </div>
          <div>
            <label className="text-gray-700 block text-sm font-medium">
              Contact Number
            </label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded mt-1"
              placeholder="Enter your phone number"
            />
          </div>
          {/* File Upload */}
          <div className="md:col-span-2">
            <label htmlFor="file" className="block text-gray-600 text-sm mb-2">
              Upload File (optional)
            </label>
            <input
              type="file"
              id="file"
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold  file:text-primaryBlue file:bg-white hover:file:bg-blue-100"
              placeholder="Attach file related to your query"
            />
          </div>
          <div>
            <label className="text-gray-700 block text-sm font-medium">
              Your Query
            </label>
            <textarea
              name="query"
              value={formData.query}
              onChange={handleChange}
              required
              className="w-full p-2 border rounded mt-1 h-24"
              placeholder="Describe your requirements"
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-primaryBlue text-white p-2 rounded-lg hover:bg-blue-700 transition"
          >
            Submit Request
          </button>
        </form>
      </div>
    </div>
  );
};

export default ConsultationModal;
