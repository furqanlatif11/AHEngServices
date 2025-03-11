'use client';

import React, { useState } from "react";
import { motion } from "framer-motion"; // Import framer motion
import ConsultationModal from "../../_components/consultation-modal";

const ConsultationBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 50 }} // Start with 0 opacity and slide up
      whileInView={{ opacity: 1, y: 0 }} // Fade in and slide to position
      transition={{ duration: 0.8 }} // Transition duration
      className="bg-blue-100 px-6 py-12 my-12"
    >
      <div className="customWidth mx-auto text-center">
        <h2 className="sectionInnerHeading font-bold text-black mb-4">
          Optimize Your Industrial Processes with Expert Automation!
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
        >
          Book a Free Consultation
        </button>
      </div>

      {/* Reusable Consultation Form */}
      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </motion.section>
  );
};

export default ConsultationBanner;
