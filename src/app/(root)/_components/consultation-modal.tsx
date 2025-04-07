import React, { useState } from "react";

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ConsultationModal: React.FC<ConsultationModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    contact: "",
    query: "",
  });

  if (!isOpen) return null; // Don't render if modal is not open

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form Data Submitted:", formData);
    onClose(); // Close modal after submission
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center p-4 z-50">
      <div className="bg-white rounded-lg shadow-lg p-6 max-w-lg w-full relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-4 text-gray-500 hover:text-gray-700 text-lg"
        >
          &times;
        </button>
        <h3 className="text-2xl font-bold text-gray-800 mb-4 text-center">Request a Consultation</h3>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="text-gray-700 block text-sm font-medium">Full Name</label>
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
          <div>
            <label className="text-gray-700 block text-sm font-medium">Email</label>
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
          <div>
            <label className="text-gray-700 block text-sm font-medium">Contact Number</label>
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
          <div>
            <label className="text-gray-700 block text-sm font-medium">Your Query</label>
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
