"use client";
import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Define TypeScript type for services
type Service = {
  title: string;
  image: string;
  label: string;
  link: string;
};

const PLCProgrammingServices: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }

    // Cleanup overflow style on unmount
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [isModalOpen]);

  // Services Data
  const services: Service[] = [
    {
      title: "Custom PLC Programming",
      image: "/assets/images/CustomPLCProgramming.webp",
      label: "Tailored Solutions",
      link: "/service/custom-plc",
    },
    {
      title: "PLC Software Development & Optimization",
      image: "/assets/images/PLC Devlopment.webp",
      label: "Optimize Systems",
      link: "/service/plc-software",
    },
    {
      title: "PLC Troubleshooting & Debugging",
      image: "/assets/images/PLC Debugging.webp",
      label: "Quick Diagnostics",
      link: "/service/plc-troubleshooting",
    },
    {
      title: "PLC Integration",
      image: "/assets/images/PLC Integration.webp",
      label: "Seamless Connectivity",
      link: "/service/plc-integration",
    },
    {
      title: "PLC System Upgrades",
      image: "/assets/images/SystemUpgrades.webp",
      label: "Stay Modern",
      link: "/service/plc-upgrades",
    },
    {
      title: "Training & Support",
      image: "/assets/images/PLCSupport.webp",
      label: "Expert Training",
      link: "/service/training-support",
    },
  ];

  const handleOpenModal = (service: Service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedService(null);
  };

  return (
    <section className="py-16 bg-white">
      <div className="customWidth mx-auto px-6 lg:px-0">
        {/* Header Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="sectionHeading font-bold text-gray-900">
            Our Top-Notch PLC Programming Services
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-700">
            Cutting-edge PLC solutions designed for seamless operations and high
            performance.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              service={service}
              onOpenModal={handleOpenModal}
            />
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedService && (
        <div className="fixed inset-0 bg-gray-500 bg-opacity-50 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-white p-8 rounded-lg shadow-lg max-w-lg w-full relative">
            <h3 className="text-xl font-bold text-center mb-4">
              Request a Quote
            </h3>

            <form className="space-y-4">
              {/* Name and Company in the same row */}
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-gray-700">Name</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded"
                    placeholder="Enter your name"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-700">Company</label>
                  <input
                    type="text"
                    className="w-full p-2 border border-gray-300 rounded"
                    placeholder="Enter your company name"
                    required
                  />
                </div>
              </div>

              {/* Phone Number and Email in the same row */}
              <div className="flex space-x-4">
                <div className="flex-1">
                  <label className="block text-gray-700">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full p-2 border border-gray-300 rounded"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>
                <div className="flex-1">
                  <label className="block text-gray-700">Email</label>
                  <input
                    type="email"
                    className="w-full p-2 border border-gray-300 rounded"
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {/* Selected Service Name */}
              <div>
                <label className="block text-gray-700">Service Name</label>
                <input
                  type="text"
                  className="w-full p-2 border border-gray-300 rounded"
                  value={selectedService.title}
                  readOnly
                />
              </div>

              {/* Inquiry Textbox */}
              <div>
                <label className="block text-gray-700">Inquiry</label>
                <textarea
                  className="w-full p-2 border border-gray-300 rounded"
                  placeholder="Enter your inquiry"
                  rows={4}
                  required
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="flex justify-center mt-4">
                <button
                  type="submit"
                  className="bg-primaryBlue text-white py-2 px-6 rounded font-semibold"
                >
                  Submit Inquiry
                </button>
              </div>
            </form>

            {/* Close Button */}
            <button
              className="absolute top-2 right-2 text-gray-600 font-bold"
              onClick={handleCloseModal}
            >
              X
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

// Service Card Component
const ServiceCard: React.FC<{
  service: Service;
  onOpenModal: (service: Service) => void;
}> = ({ service, onOpenModal }) => {
  return (
    <motion.div
      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Image Background */}
      <div className="relative">
        <Image
          src={service.image}
          alt={service.title}
          width={500}
          height={500}
          className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {/* Black Overlay on Hover */}
        <div className="absolute inset-0 bg-black opacity-50 "></div>
      </div>

      {/* Service Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center text-center p-6 transition-all duration-300">
        {/* Label Tag */}
        <span className="text-white bg-primaryBlue px-3 py-1 rounded text-sm">
          {service.label}
        </span>

        {/* Title */}
        <h3 className="text-white text-2xl font-bold mt-3">{service.title}</h3>

        {/* Get Quote Button */}
        <button
          onClick={() => onOpenModal(service)}
          className="absolute z-10 bottom-0 left-1/2 transform -translate-x-1/2 translate-y-full group-hover:translate-y-0 transition-all duration-500 bg-primaryRed text-white py-2 px-4 rounded font-semibold"
        >
          Share Inquiry
        </button>
      </div>

      {/* Hover Gradient Effect (Black Gradient from Bottom) */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
    </motion.div>
  );
};

export default PLCProgrammingServices;
