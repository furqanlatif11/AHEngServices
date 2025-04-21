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

const ConsultationBanner: React.FC<ConsultationBannerProps> = ({ title, subtitle, backgroundColor, btnText = false }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className={`px-6 py-12 my-12 ${backgroundColor ? "bg-blue-100" : "bg-transparent"}`}
    >
      <div className="customWidth mx-auto text-center">
        <h2 className="sectionHeading font-bold text-primaryBlue mb-4">{title}</h2>
        <p className="text-base text-[#222222] mb-4">{subtitle}</p>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-primaryBlue hover:bg-transparent border border-primaryBlue hover:border-primaryBlue hover:text-primaryBlue text-white font-semibold py-3 px-6 rounded-full transition duration-300"
        >
          {btnText || "Get a Free Consultation"}
        </button>
      </div>

      {/* Reusable Consultation Form */}
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </motion.section>
  );
};

export default ConsultationBanner;
