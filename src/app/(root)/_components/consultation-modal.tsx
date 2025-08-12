"use client";
import React, { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";
import {
  X,
  Upload,
  Send,
  User,
  Mail,
  Phone,
  MessageSquare,
  Building2,
  Trash2,
} from "lucide-react";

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
    subject: "",
    message: "",
    file: null as File | null,
  });
  const [loading, setLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.length) {
      setFormData((prev) => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const removeFile = () => {
    setFormData((prev) => ({ ...prev, file: null }));
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("name", formData.name);
    formDataToSend.append("email", formData.email);
    formDataToSend.append("contact", formData.contact);
    formDataToSend.append(
      "subject",
      formData.subject || "Consultation Request"
    );
    formDataToSend.append("message", formData.message);
    if (formData.file) {
      formDataToSend.append("file", formData.file);
    }

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        body: formDataToSend,
      });

      if (response.ok) {
        toast.success("Your consultation request has been sent successfully!");
        setFormData({
          name: "",
          email: "",
          contact: "",
          subject: "",
          message: "",
          file: null,
        });
        onClose();
      } else {
        toast.error("There was an error sending your request.");
      }
    } catch (error) {
      console.error("Error sending request:", error);
      toast.error("An unexpected error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* Modal */}
      <div
        className="relative w-full max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden
               max-h-[65vh] flex flex-col"
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 px-6 py-4 relative flex-shrink-0">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onClose();
            }}
            className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30"
          >
            <X className="w-4 h-4 text-white" />
          </button>

          <div className="flex items-center gap-3">
            <Building2 className="w-6 h-6 text-white" />
            <div>
              <h3 className="text-xl font-semibold text-white">
                Request Consultation
              </h3>
              <p className="text-blue-100 text-sm">
                Get expert advice for your automation needs
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Form */}
        <div className="overflow-y-auto p-6 flex-1">
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 lg:grid-cols-3 gap-6"
          >
            {/* Left Column */}
            <div className="space-y-4">
              {/* Name */}
              <div className="relative">
                <User className="absolute left-3 top-1/4  text-primaryBlue" />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Full Name"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg"
                />
              </div>

              {/* Email */}
              <div className="relative">
                <Mail className="absolute left-3 top-1/4  text-primaryBlue" />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email Address"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg"
                />
              </div>

              {/* Contact */}
              <div className="relative">
                <Phone className="absolute left-3 top-1/4 text-primaryBlue" />
                <input
                  type="text"
                  name="contact"
                  value={formData.contact}
                  onChange={handleChange}
                  required
                  placeholder="Contact Number"
                  className="w-full pl-10 pr-4 py-3 border rounded-lg"
                />
              </div>

              {/* Subject */}
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Subject (Optional)"
                className="w-full px-4 py-3 border rounded-lg"
              />
            </div>

            {/* Middle Column */}
            <div className="relative">
              <MessageSquare className="absolute left-3 top-4 text-primaryBlue" />
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                required
                rows={8}
                placeholder="Describe your automation requirements..."
                className="w-full pl-10 pr-4 py-3 border rounded-lg resize-none"
              />
            </div>

            {/* Right Column */}
            <div className="space-y-4">
              {/* Upload Button */}
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="w-full border-2 border-dashed rounded-lg p-4 text-center hover:border-primaryBlue"
              >
                <Upload className="w-6 h-6 mx-auto mb-2 text-primaryBlue" />
                <p className="text-sm text-gray-600 mb-1">
                  {formData.file ? formData.file.name : "Upload specifications"}
                </p>
                <p className="text-xs text-gray-400">PDF, DOC up to 10MB</p>
              </button>

              {/* Hidden File Input */}
              <input
                ref={fileInputRef}
                type="file"
                accept=".pdf,.doc,.docx,image/*"
                onChange={handleFileChange}
                className="hidden"
              />

              {/* Remove File Button */}
              {formData.file && (
                <button
                  type="button"
                  onClick={removeFile}
                  className="flex items-center gap-1 text-red-600 hover:text-red-800 text-sm font-medium"
                >
                  <Trash2 className="w-4 h-4" /> Remove file
                </button>
              )}
              <p className="text-xs text-gray-500 text-center mt-1">
                We&apos;ll respond within 24 hours with a detailed consultation plan.
              </p>
              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 px-4 rounded-lg flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Request
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ConsultationModal;
