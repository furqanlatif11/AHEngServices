'use client';
import React, { useState } from "react";
import ConsultationModal from "../../_components/consultation-modal";

const ConsultationBanner = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <section className="bg-gray-900 text-white py-12 px-6   shadow-lg">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="sectionInnerHeading font-bold mb-4">
          Optimize Your Industrial Processes with Expert Automation!
        </h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300 "
        >
          Book a Free Consultation
        </button>
      </div>

      {/* Reusable Consultation Form */}
      <ConsultationModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </section>
  );
};

export default ConsultationBanner;
