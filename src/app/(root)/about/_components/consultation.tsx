"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import ConsultationModal from "../../_components/consultation-modal";

interface ConsultationBannerProps {
  title: string;
  subtitle: string;
  btnText?: string; // Optional prop for button text
  backgroundColor?: boolean; // Optional prop to enable background color
}

const ConsultationBanner: React.FC<ConsultationBannerProps> = ({
  title,
  subtitle,
  backgroundColor = false,
  btnText = "Book a Free Consultation",
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`px-6 py-16 my-16 ${backgroundColor ? "bg-primaryBlue text-white" : " text-gray-900"}`}
    >
      <div className="customWidth mx-auto text-center max-w-4xl">
        {/* Heading */}
        <h2 className={`sectionHeading text-3xl lg:text-4xl font-bold mb-4 ${backgroundColor ? "text-white" : "text-primaryBlue"}`}>
          {title}
        </h2>

        {/* Subtitle */}
        <p className={`text-lg mb-8 ${backgroundColor ? "text-white/90" : "text-gray-700"}`}>
          {subtitle}
        </p>

        {/* CTA Button */}
        <button
          onClick={() => setIsModalOpen(true)}
          className={`relative inline-flex items-center justify-center px-8 py-3 rounded-full font-semibold overflow-hidden transition-all duration-500
            ${backgroundColor
              ? "bg-white text-primaryBlue hover:bg-transparent hover:text-white border border-white"
              : "bg-primaryBlue text-white hover:bg-white hover:text-primaryBlue border border-primaryBlue"} 
            shadow-md hover:shadow-lg`}
        >
          {btnText}
        </button>
      </div>

      {/* Consultation Modal */}
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </motion.section>
  );
};

export default ConsultationBanner;
