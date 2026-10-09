"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, ClipboardList, Settings2 } from "lucide-react";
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
    <section className="sectionSpacing max-sm:px-5">
      <motion.div
        className="mx-auto grid max-w-7xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-[0_24px_70px_-40px_rgba(15,23,42,0.4)] lg:grid-cols-12"
        initial={false}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <aside className="relative isolate overflow-hidden bg-primaryBlue px-6 py-8 text-white sm:px-9 sm:py-10 lg:col-span-4 lg:px-8 lg:py-12">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-72 w-72 rounded-full border-[36px] border-white/[0.07]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-44 w-44 rounded-full border border-white/10"
          />

          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
            <span className="h-1.5 w-1.5 rounded-full bg-white" aria-hidden="true" />
            Get in touch
          </p>
          <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
            Let’s talk about what your operation needs.
          </h2>
          <p className="mt-4 text-sm leading-7 text-blue-100 sm:text-base">
            Share a few details about your requirements. Our team can use them
            to understand your inquiry and identify a practical next step.
          </p>

          <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-primaryBlue">
                <ClipboardList className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">
                  Helpful details to include
                </p>
                <p className="mt-0.5 text-xs leading-5 text-blue-100">
                  A little context helps us understand your request.
                </p>
              </div>
            </div>
            <ul className="mt-4 space-y-3 border-t border-white/15 pt-4">
              {[
                "The product, system, or service",
                "Your application or project requirements",
                "Any relevant files or specifications",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs leading-5 text-blue-50">
                  <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-200" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 flex items-center gap-2 text-xs font-medium text-blue-100">
            <Settings2 className="h-4 w-4" aria-hidden="true" />
            Automation · Instrumentation · Engineering support
          </div>
        </aside>

        <div className="px-5 py-7 sm:px-8 sm:py-9 lg:col-span-8 lg:px-10 lg:py-12">
          <div className="mb-7">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primaryBlue">
              Contact our team
            </p>
            <h3 className="sectionHeading mt-2 text-primaryDark">
              Send us a message
            </h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Complete the form and include any details that will help us
              understand your request.
            </p>
          </div>

          <form
            className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6"
            onSubmit={handleSubmit}
            encType="multipart/form-data"
          >
            <InputField label="Full Name" name="name" value={formData.name} required onChange={handleChange} />
            <InputField label="Email Address" name="email" type="email" value={formData.email} required onChange={handleChange} />
            <InputField label="Phone Number" name="contact" value={formData.contact} onChange={handleChange} />
            <InputField label="Subject" name="subject" value={formData.subject} required onChange={handleChange} />
            <div className="sm:col-span-2">
              <InputField label="Your Message" name="message" type="textarea" value={formData.message} required onChange={handleChange} rows={5} />
            </div>

            {/* File Upload */}
            <div className="sm:col-span-2">
              <label className="mb-2 block text-sm font-medium text-primaryDark" htmlFor="file">
                Upload File (optional)
              </label>
              <input
                type="file"
                id="file"
                name="file"
                onChange={handleFileChange}
                className="block w-full rounded-xl border border-slate-200 bg-slate-50 text-sm text-gray-500 file:mr-4 file:border-0 file:bg-blue-50 file:px-4 file:py-3 file:text-sm file:font-semibold file:text-primaryBlue hover:file:bg-blue-100"
              />
            </div>

            {/* Submit */}
            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-primaryBlue px-5 py-3 font-semibold text-white shadow-md shadow-blue-900/15 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                {!isSubmitting && (
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                )}
              </button>
            </div>
          </form>
        </div>
      </motion.div>
    </section>
  );
};

export default ContactForm;
