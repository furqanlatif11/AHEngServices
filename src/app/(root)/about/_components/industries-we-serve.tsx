"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Slider from "react-slick";
import toast from "react-hot-toast";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { FiCheck, FiSend, FiUpload, FiX, FiArrowRight } from "react-icons/fi";

// ==================== CONSTANTS ====================
const INDUSTRIES_DATA = [
  {
    id: "manufacturing",
    title: "Manufacturing & Process Automation",
    backgroundImage: "/assets/images/manufacturingImg.png",
    description: "Advanced automation solutions for modern manufacturing",
  },
  {
    id: "oil-gas-power",
    title: "Oil & Gas & Power",
    backgroundImage: "/assets/images/powerPlant.png",
    description: "Energy sector automation and control systems",
  },
  {
    id: "chemicals",
    title: "Chemical Industries",
    backgroundImage: "/assets/images/chemicalsImg.png",
    description: "Process control for chemical manufacturing",
  },
  {
    id: "smart-manufacturing",
    title: "Smart Manufacturing",
    backgroundImage: "/assets/images/smartManufacturing.png",
    description: "Industry 4.0 and IoT integration",
  },
  {
    id: "food-beverage",
    title: "Food & Beverage",
    backgroundImage: "/assets/images/food&beverage.png",
    description: "Food processing automation solutions",
  },
  {
    id: "automobiles",
    title: "Automobiles Industry",
    backgroundImage: "/assets/images/autoMobile.png",
    description: "Automotive manufacturing automation",
  },
  {
    id: "sugar-flour",
    title: "Sugar Industry & Flour Industry",
    backgroundImage: "/assets/images/SugarMill.png",
    description: "Agricultural processing automation",
  },
  {
    id: "distillery-textiles",
    title: "Distillery & Textiles Industry",
    backgroundImage: "/assets/images/DistilleryPlant.png",
    description: "Specialized industrial automation",
  },
];

const SLIDER_SETTINGS = {
  dots: true,
  infinite: true,
  speed: 600,
  autoplay: true,
  autoplaySpeed: 3500,
  pauseOnHover: true,
  arrows: false,
  slidesToShow: 4,
  slidesToScroll: 1,
  cssEase: "cubic-bezier(0.4, 0, 0.2, 1)",
  dotsClass: "slick-dots custom-dots",
  responsive: [
    { breakpoint: 1536, settings: { slidesToShow: 4, dots: false } },
    { breakpoint: 1280, settings: { slidesToShow: 3, dots: false } },
    { breakpoint: 1024, settings: { slidesToShow: 2, dots: false } },
    { breakpoint: 768, settings: { slidesToShow: 1, dots: true } },
    { breakpoint: 640, settings: { slidesToShow: 1, dots: true } },
  ],
};

// ==================== TYPES ====================
interface FormData {
  name: string;
  email: string;
  phone: string;
  message: string;
  file: File | null;
}

interface IndustryCardProps {
  industry: (typeof INDUSTRIES_DATA)[0];
  index: number;
  onInquiry: (title: string) => void;
}

// ==================== INDUSTRY CARD COMPONENT ====================
const IndustryCard: React.FC<IndustryCardProps> = ({
  industry,
  index,
  onInquiry,
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkWidth = () => setIsDesktop(window.innerWidth >= 768);
    checkWidth(); // initial check
    window.addEventListener("resize", checkWidth);
    return () => window.removeEventListener("resize", checkWidth);
  }, []);

  return (
    <div className="px-3 md:px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: index * 0.1 }}
        viewport={{ once: true }}
        onHoverStart={() => setIsHovered(true)}
        onHoverEnd={() => setIsHovered(false)}
        className="relative group rounded-2xl md:rounded-3xl overflow-hidden h-[400px] sm:h-[420px] md:h-[450px] shadow-xl"
      >
        {/* Background Image */}
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
          style={{ backgroundImage: `url(${industry.backgroundImage})` }}
        />

        {/* Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/50 to-black/90" />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {/* Content */}
        <div className="relative h-full flex flex-col justify-end p-5 sm:p-6 md:p-8 pb-6 sm:pb-8">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: isHovered ? 1 : 0, x: isHovered ? 0 : -20 }}
            transition={{ duration: 0.3 }}
            className="absolute top-5 sm:top-6 left-5 sm:left-6"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-medium text-white border border-white/30">
              <span className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-pulse" />
              Expert Solutions
            </span>
          </motion.div>

          {/* Title */}
          <motion.h3
            className="text-xl sm:text-2xl md:text-2xl font-bold text-white mb-3 leading-tight"
            animate={{ y: isHovered ? -10 : 0 }}
            transition={{ duration: 0.3 }}
          >
            {industry.title}
          </motion.h3>

          {/* Description - Always visible on mobile, hover on desktop */}
          <motion.p
            className="text-blue-100 text-sm mb-4 md:overflow-hidden"
            initial={{ opacity: 1, height: "auto" }}
            animate={{
              opacity: isDesktop ? (isHovered ? 1 : 0) : 1,
              height: isDesktop ? (isHovered ? "auto" : 0) : "auto",
            }}
            transition={{ duration: 0.3 }}
          >
            {industry.description}
          </motion.p>

          {/* CTA Button */}
          <motion.button
            onClick={() => onInquiry(industry.title)}
            className="relative inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 bg-white text-primaryBlue rounded-full font-semibold text-sm overflow-hidden group/btn w-full sm:w-auto"
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 1, y: 0 }}
            animate={{
              opacity: isDesktop ? (isHovered ? 1 : 0) : 1,
              height: isDesktop ? (isHovered ? "auto" : 0) : "auto",
            }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <span className="relative z-10 flex items-center gap-2">
              Share Inquiry
              <FiArrowRight className="transition-transform group-hover/btn:translate-x-1" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-white opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300" />
          </motion.button>

          {/* Corner Accent */}
          <div className="absolute top-0 right-0 w-24 sm:w-32 h-24 sm:h-32 bg-gradient-to-br from-blue-400/20 to-transparent rounded-bl-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        </div>

        {/* Border Glow */}
        <div className="absolute inset-0 rounded-2xl md:rounded-3xl border-2 border-transparent group-hover:border-blue-400/50 transition-all duration-500" />
      </motion.div>
    </div>
  );
};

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
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    phone: "",
    message: "",
    file: null,
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = isModalOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // ==================== HANDLERS ====================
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
        toast.error("File size must be less than 5MB");
        return;
      }
      setFormData((prev) => ({ ...prev, file }));
      toast.success("File uploaded successfully");
    }
  };

  const handleRemoveFile = () => {
    setFormData((prev) => ({ ...prev, file: null }));
  };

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
        toast.success("✅ Inquiry submitted successfully!");
        closeModal();
      } else {
        const errorData = await response.json();
        toast.error(errorData.message || "Failed to submit inquiry");
      }
    } catch (error) {
      console.error("Submission error:", error);
      toast.error("An unexpected error occurred. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // ==================== RENDER ====================
  return (
    <>
      <section className="relative min-h-[100dvh] md:h-[100dvh] md:min-h-[800px] md:max-h-[1200px] overflow-visible py-12 md:py-0">
        {/* Background Container */}
        <div className="absolute inset-0 h-[400px] md:h-[55%] lg:h-[60%]">
          <div className="customWidth mx-auto h-full rounded-3xl bg-gradient-to-b from-primaryBlue via-blue-950 to-primaryBlue overflow-hidden" />
        </div>

        {/* Content Container */}
        <div className="relative h-full customWidth mx-auto px-4 sm:px-6 lg:px-8 flex flex-col">
          {/* Header Section */}
          <div className="pt-12 sm:pt-16 md:pt-20 lg:pt-24 pb-8 sm:pb-12 md:pb-16">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="text-center"
            >
              {/* Title */}
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight px-4">
                Industries We{" "}
                <span className="bg-clip-text text-white">Serve</span>
              </h2>

              {/* Description */}
              <p className="text-gray-200 text-sm sm:text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-4">
                With decades of expertise, we deliver cutting-edge automation
                solutions and engineering excellence across diverse sectors
                worldwide.
              </p>
            </motion.div>
          </div>

          {/* Cards Container */}
          <div className="flex-1 relative pb-16 md:pb-0">
            <div className="relative md:absolute md:inset-x-0 md:top-0 z-10">
              <Slider {...SLIDER_SETTINGS}>
                {INDUSTRIES_DATA.map((industry, index) => (
                  <IndustryCard
                    key={industry.id}
                    industry={industry}
                    index={index}
                    onInquiry={openModal}
                  />
                ))}
              </Slider>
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
                  {/* Contact Information */}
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

                  {/* Industry & File Upload */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Selected Industry */}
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

                    {/* File Upload */}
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
                          <FiUpload className="text-lg group-hover:scale-110 transition-transform" />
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
                            className="p-1.5 hover:bg-red-500/20 rounded-lg transition-colors text-red-400 hover:text-red-300 flex-shrink-0"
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

                  {/* Message */}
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

                  {/* Action Buttons */}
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
                      className="flex-1 px-6 py-3 bg-white text-blue-900 rounded-xl hover:bg-blue-50 font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 transition-all shadow-lg shadow-white/20 hover:shadow-white/30 text-sm"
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

      {/* Custom Styles */}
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
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Custom dots styling */
        :global(.custom-dots) {
          bottom: -40px !important;
        }
        :global(.custom-dots li button:before) {
          font-size: 8px !important;
          color: white !important;
          opacity: 0.5 !important;
        }
        :global(.custom-dots li.slick-active button:before) {
          opacity: 1 !important;
          color: white !important;
        }
      `}</style>
    </>
  );
};

export default IndustriesWeServe;
