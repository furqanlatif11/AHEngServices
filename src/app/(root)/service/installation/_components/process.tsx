"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaClipboardList, FaTools, FaCogs, FaCheckCircle } from "react-icons/fa";

const steps = [
  {
    id: 1,
    title: "Planning & Assessment",
    description:
      "We evaluate your plant layout and system requirements to create a custom installation roadmap. This ensures minimal downtime and risk-free execution.",
    icon: <FaClipboardList className="text-2xl text-white" />,
    bg: "bg-primaryBlue",
  },
  {
    id: 2,
    title: "Equipment Installation",
    description:
      "Our engineers install industrial components with precision, ensuring proper alignment, wiring, and integration. Safety and operational reliability are our top priority.",
    icon: <FaTools className="text-2xl text-white" />,
    bg: "bg-primaryBlue",
  },
  {
    id: 3,
    title: "System Configuration & Testing",
    description:
      "We configure software, calibrate hardware, and perform thorough testing. Every loop is verified to ensure your system runs safely and efficiently from day one.",
    icon: <FaCogs className="text-2xl text-white" />,
    bg: "bg-primaryBlue",
  },
  {
    id: 4,
    title: "Final Commissioning & Training",
    description:
      "We provide on-site commissioning and hands-on training for your team. You gain confidence in operating your systems safely and effectively.",
    icon: <FaCheckCircle className="text-2xl text-white" />,
    bg: "bg-primaryBlue",
  },
];

const InstallationProcess: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.h2
          className="text-4xl font-bold text-center text-primaryDark mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Installation Process
        </motion.h2>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {steps.map((step, idx) => (
            <motion.div
              key={step.id}
              className="flex flex-col md:flex-row items-start gap-6 p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition duration-300 group cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Icon */}
              <div
                className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center ${step.bg} transition duration-300 group-hover:scale-110`}
              >
                {step.icon}
              </div>

              {/* Text */}
              <div className="flex flex-col">
                <h3 className="text-2xl font-semibold text-primaryDark mb-2">
                  {step.title}
                </h3>
                <p className="text-gray-700 text-sm">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstallationProcess;
