"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FiCheck, FiSend, FiUpload, FiX, FiArrowRight } from "react-icons/fi";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// ==================== CONSTANTS ====================
const INDUSTRIES_DATA = [
  {
    id: "manufacturing",
    title: "Manufacturing & Process Automation",
    backgroundImage: "/assets/images/manufacturingImg.png",
    description: "Advanced automation solutions for modern manufacturing",
    color: "from-blue-500 to-cyan-500",
  },
  {
    id: "oil-gas-power",
    title: "Oil & Gas & Power",
    backgroundImage: "/assets/images/powerPlant.png",
    description: "Energy sector automation and control systems",
    color: "from-orange-500 to-red-500",
  },
  {
    id: "chemicals",
    title: "Chemical Industries",
    backgroundImage: "/assets/images/chemicalsImg.png",
    description: "Process control for chemical manufacturing",
    color: "from-purple-500 to-pink-500",
  },
  {
    id: "smart-manufacturing",
    title: "Smart Manufacturing",
    backgroundImage: "/assets/images/smartManufacturing.png",
    description: "Industry 4.0 and IoT integration",
    color: "from-emerald-500 to-teal-500",
  },
  {
    id: "food-beverage",
    title: "Food & Beverage",
    backgroundImage: "/assets/images/food&beverage.png",
    description: "Food processing automation solutions",
    color: "from-amber-500 to-orange-500",
  },
  {
    id: "automobiles",
    title: "Automobiles Industry",
    backgroundImage: "/assets/images/autoMobile.png",
    description: "Automotive manufacturing automation",
    color: "from-slate-600 to-gray-700",
  },
  {
    id: "sugar-flour",
    title: "Sugar Industry & Flour Industry",
    backgroundImage: "/assets/images/SugarMill.png",
    description: "Agricultural processing automation",
    color: "from-lime-500 to-green-500",
  },
  {
    id: "distillery-textiles",
    title: "Distillery & Textiles Industry",
    backgroundImage: "/assets/images/DistilleryPlant.png",
    description: "Specialized industrial automation",
    color: "from-indigo-500 to-blue-500",
  },
];

// ==================== TYPES ====================
interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  file: File | null;
}

// ==================== FORM INPUT COMPONENT ====================
const FormInput: React.FC<{
  name: string;
  type: string;
  label: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}> = ({ name, type, label, placeholder, value, onChange, required }) => (
  <div className="space-y-2">
    <label className="block text-sm font-semibold text-white">
      {label}
      {required && <span className="text-red-300 ml-1">*</span>}
    </label>
    <input
      name={name}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      required={required}
      className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-blue-200/60 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all outline-none"
    />
  </div>
);

// ==================== MAIN COMPONENT ====================
const IndustriesWeServe: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
    file: null,
  });

  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("File size must be less than 5MB");
        return;
      }
      setFormData((prev) => ({ ...prev, file }));
    }
  };

  const handleRemoveFile = () => {
    setFormData((prev) => ({ ...prev, file: null }));
  };

  const GlassButtonWithArrow = ({ href }: { href: string }) => (
    <Link href={href} aria-label="Explore More">
      <motion.div
        whileHover={{ scale: 1.01 }}
        whileTap={{ scale: 0.95 }}
        className="
        flex items-center justify-center
        bg-white/20 backdrop-blur-md border border-white/30
        text-white px-5 sm:px-4 py-1 sm:py-2 rounded-full
        shadow-md hover:bg-white/30 hover:shadow-lg
        transition-all duration-300 max-w-max
      "
      >
        <span className=" font-medium text-sm sm:text-base">Explore More</span>
      </motion.div>
    </Link>
  );

  const openModal = (industryTitle: string) => {
    setSelectedIndustry(industryTitle);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
      file: null,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const fd = new FormData();
    fd.append("name", formData.name);
    fd.append("email", formData.email);
    fd.append("phone", formData.phone);
    fd.append("industry", selectedIndustry || "");
    fd.append("message", formData.message);
    if (formData.file) {
      fd.append("file", formData.file);
    }

    try {
      const response = await fetch("/api/industry-inquiry", {
        method: "POST",
        body: fd,
      });

      if (response.ok) {
        alert("✅ Inquiry submitted successfully!");
        closeModal();
      } else {
        const errorData = await response.json();
        alert(errorData.message || "Failed to submit inquiry");
      }
    } catch (error) {
      console.error("Submission error:", error);
      alert("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section className="relative py-24 md:py-32 overflow-hidden">
        {/* Background Pattern (subtle on white) */}
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle at 2px 2px, rgba(15,23,42,0.03) 1px, transparent 0)`,
              backgroundSize: "40px 40px",
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-20">
            <h2 className="sectionHeading font-bold text-slate-900 mb-6">
              Industries We
              <span className="block sectionHeading text-primaryBlue ">
                Power Forward
              </span>
            </h2>

            <p className="text-slate-700 text-xl max-w-3xl mx-auto">
              From manufacturing floors to energy grids, we deliver automation
              that transforms operations
            </p>
          </div>

          {/* Alternating two-per-row layout: row-wise 75/25 and 25/75. Hovering a small card expands it to 75%. */}
          <div className="space-y-4">
            {Array.from({ length: Math.ceil(INDUSTRIES_DATA.length / 2) }).map(
              (_, rowIndex) => {
                const left = INDUSTRIES_DATA[rowIndex * 2];
                const right = INDUSTRIES_DATA[rowIndex * 2 + 1];
                const bigLeft = rowIndex % 2 === 0; // even rows: left is 75%

                return (
                  <div
                    key={rowIndex}
                    className="flex flex-col md:flex-row gap-4 items-stretch"
                  >
                    {[left, right].map((industry, colIdx) => {
                      if (!industry) {
                        // spacer to keep layout for odd count
                        return (
                          <div
                            key={`spacer-${rowIndex}-${colIdx}`}
                            className="hidden md:block flex-1"
                          />
                        );
                      }

                      const defaultIsBig = bigLeft
                        ? colIdx === 0
                        : colIdx === 1;
                      const isHovered = hoveredCard === industry.id;

                      // determine flex basis: 3 -> 75%, 1 -> 25%
                      const flexVal = hoveredCard
                        ? isHovered
                          ? 3
                          : 1
                        : defaultIsBig
                        ? 3
                        : 1;

                      return (
                        <div
                          key={industry.id}
                          onMouseEnter={() => setHoveredCard(industry.id)}
                          onMouseLeave={() => setHoveredCard(null)}
                          onFocus={() => setHoveredCard(industry.id)}
                          onBlur={() => setHoveredCard(null)}
                          style={{ flex: flexVal }}
                          className={`relative overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all duration-500 min-h-[280px] md:min-h-[320px]`}
                        >
                          <div className="absolute inset-0">
                            <img
                              src={industry.backgroundImage}
                              alt={industry.title}
                              className="w-full h-full object-cover transition-transform duration-700"
                              style={{
                                transform: isHovered
                                  ? "scale(1.08)"
                                  : "scale(1)",
                              }}
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                          </div>

                          <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                            <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center">
                              <span className="text-slate-600 text-sm font-bold">
                                {String(rowIndex * 2 + colIdx + 1).padStart(
                                  2,
                                  "0"
                                )}
                              </span>
                            </div>

                            <h3
                              className={`text-2xl md:text-3xl font-bold text-white mb-3 transition-all duration-300 ${
                                defaultIsBig ? "md:text-4xl" : ""
                              }`}
                            >
                              {industry.title}
                            </h3>

                            <p
                              className="text-white text-sm md:text-base mb-4 transition-all duration-300"
                              style={{
                                opacity: isHovered ? 1 : 0.95,
                                transform: isHovered
                                  ? "translateY(0)"
                                  : "translateY(4px)",
                              }}
                            >
                              {industry.description}
                            </p>

                            <div className="flex items-center gap-3">
                              <button
                                onClick={() => openModal(industry.title)}
                                className="ml-auto inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primaryBlue text-white text-sm hover:bg-blue-700 transition"
                              >
                                Share Inquiry
                              </button>
                            </div>
                          </div>

                          <div
                            className={`absolute inset-0 bg-gradient-to-br ${
                              industry.color
                            } opacity-0 mix-blend-overlay transition-opacity duration-500 pointer-events-none ${
                              isHovered ? "opacity-20" : ""
                            }`}
                          />
                        </div>
                      );
                    })}
                  </div>
                );
              }
            )}
          </div>

          {/* Bottom CTA */}
          <div className="mt-20 text-center">
            <div className="inline-block relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur-xl opacity-50" />
              <div className="relative bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl px-10 py-8 md:px-16 md:py-12">
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                  Industry Not Listed?
                </h3>
                <p className="text-blue-100 mb-6 text-base md:text-lg max-w-2xl mx-auto">
                  We serve many more sectors. Let's discuss how we can help your
                  business.
                </p>
                <div className="flex justify-center">
                  <GlassButtonWithArrow href="/contact" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9999] flex items-center justify-center p-3 sm:p-4"
            onClick={closeModal}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-blue-600 via-blue-700 to-blue-900 rounded-xl sm:rounded-2xl w-full max-w-5xl shadow-2xl overflow-hidden max-h-[95vh] sm:max-h-[90vh] flex flex-col border border-blue-400/20"
            >
              {/* Modal Header */}
              <div className="px-4 sm:px-6 py-3 sm:py-5 flex items-center justify-between border-b border-white/10 bg-black/20">
                <div className="flex items-center gap-2 sm:gap-4">
                  <div className="p-2 sm:p-3 bg-white/10 backdrop-blur-sm rounded-lg sm:rounded-xl">
                    <FiSend className="text-white text-lg sm:text-2xl" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-xl md:text-2xl font-bold text-white">
                      Share Your Inquiry
                    </h3>
                    <p className="text-blue-200 text-xs sm:text-sm mt-0.5 sm:mt-1 hidden sm:block">
                      Get expert consultation for your automation needs
                    </p>
                  </div>
                </div>
                <button
                  onClick={closeModal}
                  className="p-1.5 sm:p-2 hover:bg-white/10 rounded-lg transition-colors group"
                  aria-label="Close modal"
                >
                  <FiX className="text-white text-xl sm:text-2xl group-hover:rotate-90 transition-transform duration-300" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-4 sm:p-6 md:p-8 overflow-y-auto custom-scrollbar">
                <div className="space-y-4 sm:space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                    <FormInput
                      name="name"
                      type="text"
                      label="Full Name"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleInputChange}
                      required
                    />
                    <FormInput
                      name="email"
                      type="email"
                      label="Email Address"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                    />
                    <FormInput
                      name="phone"
                      type="tel"
                      label="Phone Number"
                      placeholder="+92 300 1234567"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-white">
                        Selected Industry
                      </label>
                      <div className="relative">
                        <input
                          className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/5 backdrop-blur-sm text-white cursor-not-allowed text-sm"
                          value={selectedIndustry || "No industry selected"}
                          readOnly
                        />
                        <FiCheck className="absolute right-4 top-1/2 -translate-y-1/2 text-green-400 text-lg" />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="block text-sm font-semibold text-white">
                        Upload File
                        <span className="text-blue-300 text-xs ml-2 font-normal">
                          (Optional, max 5MB)
                        </span>
                      </label>
                      {!formData.file ? (
                        <label
                          htmlFor="file-upload"
                          className="w-full px-4 py-3 border-2 border-dashed border-white/30 rounded-xl hover:border-blue-400 transition-all cursor-pointer flex items-center justify-center gap-2 text-white hover:bg-white/5 group"
                        >
                          <FiUpload className="text-lg" />
                          <span className="text-sm">Choose file</span>
                        </label>
                      ) : (
                        <div className="flex items-center justify-between gap-2 px-4 py-3 border border-white/20 rounded-xl bg-white/5 backdrop-blur-sm">
                          <span className="text-xs text-white truncate flex-1">
                            {formData.file.name}
                          </span>
                          <button
                            type="button"
                            onClick={handleRemoveFile}
                            className="p-1.5 hover:bg-red-500/20 rounded-lg transition-colors text-red-400 hover:text-red-300"
                            title="Remove file"
                          >
                            <FiX className="text-base" />
                          </button>
                        </div>
                      )}
                      <input
                        id="file-upload"
                        type="file"
                        className="hidden"
                        onChange={handleFileChange}
                        accept=".pdf,.doc,.docx,.txt,.jpg,.jpeg,.png"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-white">
                      Your Message
                      <span className="text-red-300 ml-1">*</span>
                    </label>
                    <textarea
                      name="message"
                      placeholder="Tell us about your automation requirements and project details..."
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      rows={4}
                      className="w-full px-4 py-3 border border-white/20 rounded-xl bg-white/5 backdrop-blur-sm text-white placeholder-blue-200/60 focus:ring-2 focus:ring-blue-400 focus:border-transparent transition-all resize-none outline-none text-sm"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3 pt-2">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="flex-1 px-6 py-3 border-2 border-white/30 text-white rounded-xl hover:bg-white/10 font-semibold transition-all text-sm"
                    >
                      Cancel
                    </button>
                    <button
                      type="button"
                      onClick={handleSubmit}
                      disabled={isSubmitting}
                      className="flex-1 px-6 py-3 bg-white text-blue-900 rounded-xl hover:bg-blue-50 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-lg text-sm"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-4 h-4 border-2 border-blue-300 border-t-blue-900 rounded-full animate-spin" />
                          Submitting...
                        </>
                      ) : (
                        <>
                          <FiSend className="text-base" />
                          Submit Inquiry
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <style jsx>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 10px;
        }
      `}</style>
    </>
  );
};

export default IndustriesWeServe;
