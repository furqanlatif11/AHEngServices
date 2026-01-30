"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import toast from "react-hot-toast";

interface FormData {
  name: string;
  email: string;
  contact: string;
  subject: string;
  message: string;
  file: File | null;
}

// Reusable Input Component
interface InputProps {
  label: string;
  name: keyof FormData;
  type?: string;
  value: string;
  required?: boolean;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
  rows?: number;
}

const InputField: React.FC<InputProps> = ({
  label,
  name,
  type = "text",
  value,
  required = false,
  onChange,
  rows,
}) => {
  const isTextarea = type === "textarea";

  return (
    <div className="relative">
      {isTextarea ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          rows={rows || 5}
          required={required}
          className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent resize-none"
          placeholder={label}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          required={required}
          className="peer w-full border border-gray-300 rounded-xl px-4 pt-6 pb-2 focus:outline-none focus:ring-2 focus:ring-primaryBlue focus:border-transparent placeholder-transparent"
          placeholder={label}
        />
      )}
      <label
        htmlFor={name}
        className="absolute left-4 top-2 text-gray-500 text-sm transition-all 
        peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-placeholder-shown:text-gray-400 
        peer-focus:top-2 peer-focus:text-sm peer-focus:text-gray-500"
      >
        {label} {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    </div>
  );
};

const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    contact: "",
    subject: "",
    message: "",
    file: null,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      setFormData((prev) => ({ ...prev, file: e.target.files![0] }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formPayload = new FormData();
    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const value = formData[key];
      if (value === null || value === "") return;
      if (key === "file" && value instanceof File) {
        formPayload.append("file", value);
      } else {
        formPayload.append(String(key), String(value));
      }
    });

    try {
      const res = await fetch("/api/contact", { method: "POST", body: formPayload });

      if (res.ok) {
        toast.success("Message sent successfully!");
        setFormData({ name: "", email: "", contact: "", subject: "", message: "", file: null });
      } else {
        toast.error("Failed to send message. Try again.");
      }
    } catch (err) {
      console.error(err);
      toast.error("Unexpected error occurred.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="py-20 px-6">
      <motion.div
        className="rounded-3xl p-10 max-w-4xl mx-auto border border-primaryBlue bg-white/5 backdrop-blur-md"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-10">
          <h2 className="sectionHeading font-bold text-primaryDark mb-4">
            Send Us a Message
          </h2>
          <p className="text-gray-500 text-lg">
            Have a question or want to work with us? Drop us a message below.
          </p>
        </div>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          <InputField label="Full Name" name="name" value={formData.name} required onChange={handleChange} />
          <InputField label="Email Address" name="email" type="email" value={formData.email} required onChange={handleChange} />
          <InputField label="Phone Number" name="contact" value={formData.contact} onChange={handleChange} />
          <InputField label="Subject" name="subject" value={formData.subject} required onChange={handleChange} />
          <InputField label="Your Message" name="message" type="textarea" value={formData.message} required onChange={handleChange} rows={5} />

          {/* File Upload */}
          <div className="md:col-span-2">
            <label className="block text-primaryDark text-sm mb-2" htmlFor="file">
              Upload File (optional)
            </label>
            <input
              type="file"
              id="file"
              name="file"
              onChange={handleFileChange}
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:text-primaryBlue file:bg-white hover:file:bg-blue-100"
            />
          </div>

          {/* Submit */}
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-gradient-to-r from-blue-500 to-primaryBlue text-white font-semibold py-3 rounded-xl hover:opacity-90 transition duration-300"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </div>
        </form>
      </motion.div>
    </section>
  );
};

export default ContactForm;
