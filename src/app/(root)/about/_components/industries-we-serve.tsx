"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { FiArrowRight, FiCheck, FiSend, FiUpload, FiX } from "react-icons/fi";

// ─── Data ─────────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  {
    id: "manufacturing",
    title: "Manufacturing & Automation",
    desc: "Improving production efficiency with advanced control systems.",
    image: "/assets/images/manufacturingImg.png",
  },
  {
    id: "oil-gas-power",
    title: "Oil, Gas & Power",
    desc: "Reliable automation for critical energy infrastructure.",
    image: "/assets/images/powerPlant.png",
  },
  {
    id: "chemicals",
    title: "Chemical Industries",
    desc: "Precision-driven process control for complex operations.",
    image: "/assets/images/chemicalsImg.png",
  },
  {
    id: "food-beverage",
    title: "Food & Beverage",
    desc: "Ensuring quality, safety, and operational consistency.",
    image: "/assets/images/food&beverage.png",
  },
  {
    id: "smart-manufacturing",
    title: "Smart Manufacturing",
    desc: "Industry 4.0 solutions with IoT and IIoT integration.",
    image: "/assets/images/smartManufacturing.png",
  },
  {
    id: "distillery-textiles",
    title: "Textiles & Distillery",
    desc: "Optimised systems for specialised industrial workflows.",
    image: "/assets/images/DistilleryPlant.png",
  },
] as const;

// ─── Form ─────────────────────────────────────────────────────────────────────

interface FormState {
  name: string;
  email: string;
  phone: string;
  message: string;
  file: File | null;
}

const EMPTY_FORM: FormState = {
  name: "",
  email: "",
  phone: "",
  message: "",
  file: null,
};

// ─── Industry Card ────────────────────────────────────────────────────────────

const IndustryCard: React.FC<{
  industry: (typeof INDUSTRIES)[number];
  index: number;
  onClick: () => void;
}> = ({ industry, index, onClick }) => {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label={`Open inquiry for ${industry.title}`}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClick();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group relative bg-white rounded-2xl overflow-hidden border border-slate-200 cursor-pointer transition-all duration-200 hover:border-slate-300 hover:shadow-[0_8px_32px_rgba(15,23,42,.09)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
    >
      {/* Image */}
      <div className="relative h-[176px] overflow-hidden">
        <Image
          src={industry.image}
          alt={industry.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out saturate-[.85]"
          style={{ transform: hovered ? "scale(1.06)" : "scale(1)" }}
          priority={index < 3}
        />

        {/* Index badge */}
        <div className="absolute top-3 left-3 z-10 w-7 h-7 rounded-md bg-white/90 flex items-center justify-center text-[11px] font-black text-blue-700 leading-none">
          {String(index + 1).padStart(2, "0")}
        </div>

        {/* Hover overlay */}
        <div
          className="absolute inset-0 z-10 flex items-center justify-center transition-all duration-250"
          style={{
            background: hovered
              ? "rgba(15,23,42,0.40)"
              : "rgba(15,23,42,0.00)",
          }}
        >
          <div
            className="flex items-center gap-2 bg-white text-slate-900 text-xs font-bold px-4 py-2 rounded-lg shadow-sm transition-all duration-200"
            style={{
              opacity: hovered ? 1 : 0,
              transform: hovered ? "translateY(0)" : "translateY(6px)",
            }}
          >
            <FiSend size={11} className="text-blue-600" />
            Send Inquiry
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="px-4 pt-4 pb-3">
        <h3 className="text-[13.5px] font-700 font-semibold text-slate-900 leading-snug mb-1.5">
          {industry.title}
        </h3>
        <p className="text-[12px] text-slate-400 leading-relaxed">
          {industry.desc}
        </p>
      </div>

      {/* Bottom accent bar */}
      <div
        className="h-[3px] transition-colors duration-200"
        style={{ background: hovered ? "#1d4ed8" : "#e2e8f0" }}
      />
    </div>
  );
};

// ─── Field ────────────────────────────────────────────────────────────────────

const Field: React.FC<{
  id: string;
  name: string;
  type: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
  autoComplete?: string;
}> = ({ id, name, type, label, placeholder, value, onChange, required, autoComplete }) => (
  <div className="flex flex-col gap-1.5">
    <label
      htmlFor={id}
      className="text-[10px] font-bold tracking-[.09em] uppercase text-slate-400"
    >
      {label}
      {required && <span className="text-blue-500 ml-0.5">*</span>}
    </label>
    <input
      id={id}
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      autoComplete={autoComplete}
      className="px-3 py-2.5 rounded-lg border border-slate-200 text-[13px] text-slate-900 placeholder-slate-300 focus:outline-none focus:border-blue-300 focus:ring-3 focus:ring-blue-100 transition-all bg-white"
    />
  </div>
);

// ─── Inquiry Modal ────────────────────────────────────────────────────────────

const InquiryModal: React.FC<{
  industry: string;
  onClose: () => void;
}> = ({ industry, onClose }) => {
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [resultSuccess, setResultSuccess] = useState(false);
  const firstRef = useRef<HTMLInputElement>(null);

  const onResult = (success: boolean) => {
    setResultSuccess(success);
    setShowResult(true);
  };

  const handleResultClose = () => {
    setShowResult(false);
    setForm(EMPTY_FORM);
    onClose();
  };

  useEffect(() => {
    const t = setTimeout(() => firstRef.current?.focus(), 60);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      alert("File must be under 5 MB");
      return;
    }
    setForm((p) => ({ ...p, file }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData();
    fd.append("name", form.name);
    fd.append("email", form.email);
    fd.append("phone", form.phone);
    fd.append("industry", industry);
    fd.append("message", form.message);
    if (form.file) fd.append("file", form.file);
    try {
      const res = await fetch("/api/industry-inquiry", {
        method: "POST",
        body: fd,
      });
      if (res.ok) {
        onResult(true);
      } else {
        onResult(false);
      }
    } catch (error) {
      console.error("Submission error:", error);
      onResult(false);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[9999] bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 10 }}
          transition={{ type: "spring", damping: 32, stiffness: 380 }}
          onClick={(e) => e.stopPropagation()}
          className="w-full max-w-4xl bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Header */}
          <div className="flex items-start justify-between px-5 py-4 border-b border-slate-100">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0">
                <FiSend size={15} className="text-blue-600" />
              </div>
              <div>
                <h2
                  id="modal-title"
                  className="text-[15px] font-bold text-slate-900 leading-tight"
                >
                  Share Your Inquiry
                </h2>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  We&apos;ll respond with a tailored automation proposal
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              aria-label="Close"
              className="w-7 h-7 flex items-center justify-center rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors mt-0.5 flex-shrink-0"
            >
              <FiX size={15} />
            </button>
          </div>

          {/* Form */}
          <div className="overflow-y-auto flex-1">
            <form onSubmit={handleSubmit} className="p-5 space-y-3.5">
              {/* Name / Email / Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Field
                  id="f-name"
                  name="name"
                  type="text"
                  label="Full Name"
                  placeholder="John Doe"
                  value={form.name}
                  onChange={handleChange}
                  required
                  autoComplete="name"
                />
                <Field
                  id="f-email"
                  name="email"
                  type="email"
                  label="Email"
                  placeholder="john@company.com"
                  value={form.email}
                  onChange={handleChange}
                  required
                  autoComplete="email"
                />
                <Field
                  id="f-phone"
                  name="phone"
                  type="tel"
                  label="Phone"
                  placeholder="+92 300 0000000"
                  value={form.phone}
                  onChange={handleChange}
                  required
                  autoComplete="tel"
                />
              </div>

              {/* Industry chip + File */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {/* Read-only industry */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold tracking-[.09em] uppercase text-slate-400">
                    Industry
                  </span>
                  <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-blue-200 bg-blue-50 text-[13px] font-semibold text-blue-700 min-w-0">
                    <FiCheck size={12} className="text-blue-500 flex-shrink-0" />
                    <span className="truncate">{industry}</span>
                  </div>
                </div>

                {/* File upload */}
                <div className="flex flex-col gap-1.5">
                  <span className="text-[10px] font-bold tracking-[.09em] uppercase text-slate-400">
                    Attachment{" "}
                    <span className="normal-case font-normal tracking-normal text-slate-300">
                      (optional · max 5 MB)
                    </span>
                  </span>
                  {!form.file ? (
                    <label
                      htmlFor="f-file"
                      className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg border border-dashed border-slate-300 hover:border-blue-400 text-slate-400 hover:text-blue-600 text-[12px] cursor-pointer transition-colors"
                    >
                      <FiUpload size={12} />
                      Choose file
                      <input
                        id="f-file"
                        type="file"
                        className="hidden"
                        accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                        onChange={handleFile}
                      />
                    </label>
                  ) : (
                    <div className="flex items-center gap-2 px-3 py-2.5 rounded-lg border border-slate-200 bg-slate-50">
                      <span className="text-[12px] text-slate-600 truncate flex-1">
                        {form.file.name}
                      </span>
                      <button
                        type="button"
                        onClick={() => setForm((p) => ({ ...p, file: null }))}
                        className="flex-shrink-0 text-slate-400 hover:text-red-500 transition-colors"
                      >
                        <FiX size={12} />
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="f-message"
                  className="text-[10px] font-bold tracking-[.09em] uppercase text-slate-400"
                >
                  Message<span className="text-blue-500 ml-0.5">*</span>
                </label>
                <textarea
                  id="f-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={3}
                  placeholder="Describe your automation requirements and project scope…"
                  className="px-3 py-2.5 rounded-lg border border-slate-200 text-[13px] text-slate-900 placeholder-slate-300 focus:outline-none focus:border-blue-300 focus:ring-3 focus:ring-blue-100 transition-all resize-none"
                />
              </div>

              {/* Actions */}
              <div className="flex gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 py-2.5 rounded-lg border border-slate-200 text-[13px] font-semibold text-slate-500 hover:bg-slate-50 hover:text-slate-700 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex-1 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-700 disabled:opacity-55 text-white text-[13px] font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  {submitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-blue-400/40 border-t-white rounded-full animate-spin" />
                      Submitting…
                    </>
                  ) : (
                    <>
                      <FiSend size={12} />
                      Submit Inquiry
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </motion.div>

      {/* Result Modal */}
      <AnimatePresence>
        {showResult && (
          <ResultModal success={resultSuccess} onClose={handleResultClose} />
        )}
      </AnimatePresence>
    </>
  );
};
// ─── Result Modal ──────────────────────────────────────

const ResultModal = ({ success, onClose }: { success: boolean; onClose: () => void }) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
    className="fixed inset-0 bg-slate-900/50 backdrop-blur-[2px] flex items-center justify-center z-[10000] p-4"
  >
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9, y: 20 }}
      transition={{ type: "spring", damping: 25, stiffness: 300 }}
      onClick={(e) => e.stopPropagation()}
      className="bg-white rounded-2xl p-8 max-w-sm w-full text-center border border-slate-200 shadow-xl"
    >
      {/* Icon */}
      <div className={`w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4 ${success ? "bg-green-100" : "bg-red-100"}`}>
        {success ? (
          <FiCheck size={28} className="text-green-600" />
        ) : (
          <FiX size={28} className="text-red-600" />
        )}
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold text-slate-900 mb-2">
        {success ? "Inquiry Sent Successfully!" : "Submission Failed"}
      </h3>

      {/* Message */}
      <p className="text-sm text-slate-500 mb-6">
        {success
          ? "Thank you for your inquiry. We&apos;ll review your details and contact you within 24 hours with a tailored automation solution."
          : "We encountered an issue while submitting your inquiry. Please check your connection and try again."}
      </p>

      {/* Action Button */}
      <button
        onClick={onClose}
        className={`w-full py-2.5 rounded-lg font-semibold text-sm transition-colors ${
          success
            ? "bg-green-600 hover:bg-green-700 text-white"
            : "bg-red-600 hover:bg-red-700 text-white"
        }`}
      >
        {success ? "Close" : "Try Again"}
      </button>
    </motion.div>
  </motion.div>
);
// ─── Main ─────────────────────────────────────────────────────────────────────

const IndustriesWeServe: React.FC = () => {
  const [modalIndustry, setModalIndustry] = useState<string | null>(null);

  useEffect(() => {
    document.body.style.overflow = modalIndustry ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [modalIndustry]);

  return (
    <>
      <section className="py-20 bg-[#f9f9f7]">
        <div className="max-w-5xl mx-auto px-6">

          {/* Header */}
          <div className="mb-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-6 h-[1.5px] bg-blue-700 block" />
              <span className="text-[11px] font-bold tracking-[.15em] uppercase text-blue-700">
                Sectors We Serve
              </span>
            </div>
            <h2 className="text-[clamp(32px,4.5vw,52px)] font-extrabold text-slate-900 tracking-[-0.025em] leading-[1.06] mb-3">
              Industries we{" "}
              <em className="not-italic text-blue-700">power forward</em>
            </h2>
            <p className="text-slate-500 text-[15px] max-w-md leading-relaxed">
              Click any sector to share your inquiry — we&apos;ll get back with a
              tailored automation solution.
            </p>
          </div>

          {/* 3-col card grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {INDUSTRIES.map((ind, i) => (
              <IndustryCard
                key={ind.id}
                industry={ind}
                index={i}
                onClick={() => setModalIndustry(ind.title)}
              />
            ))}
          </div>

          {/* CTA row */}
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-4 bg-white border border-slate-200 rounded-2xl px-6 py-5">
            <div>
              <p className="text-[14px] font-bold text-slate-800 mb-0.5">
                Don&apos;t see your sector?
              </p>
              <p className="text-[13px] text-slate-400">
                We work across many more industries and custom verticals.
              </p>
            </div>
            <button
              onClick={() => setModalIndustry("General Inquiry")}
              className="flex-shrink-0 inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-700 text-white text-[13px] font-bold px-5 py-2.5 rounded-xl transition-colors"
            >
              Start a conversation
              <FiArrowRight size={13} />
            </button>
          </div>

        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {modalIndustry && (
          <InquiryModal
            industry={modalIndustry}
            onClose={() => setModalIndustry(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default IndustriesWeServe;