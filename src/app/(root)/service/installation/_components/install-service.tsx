"use client";

import React from "react";
import {
  Terminal,
  Cpu,
  Settings,
  Network,
  SlidersHorizontal,
  Cable,
  Loader2,
  Wrench,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: <Cpu className="h-10 w-10 text-primaryBlue" />,
    title: "PLC & HMI Installation",
    description:
      "Safe installation and configuration of PLCs and HMIs to ensure precise control and risk-free operations.",
  },
  {
    icon: <Terminal className="h-10 w-10 text-primaryBlue" />,
    title: "SCADA System Setup",
    description:
      "Centralized monitoring with SCADA systems, minimizing operational errors and ensuring plant-wide visibility.",
  },
  {
    icon: <SlidersHorizontal className="h-10 w-10 text-primaryBlue" />,
    title: "Field Instrument Wiring",
    description:
      "Wiring and loop checks for sensors and actuators with full safety compliance and accurate signal flow.",
  },
  {
    icon: <Settings className="h-10 w-10 text-primaryBlue" />,
    title: "Control Panel Fabrication",
    description:
      "Custom panel fabrication with standardized wiring, risk-checked layouts, and compliance with safety standards.",
  },
  {
    icon: <Cable className="h-10 w-10 text-primaryBlue" />,
    title: "Cable Tray & Termination",
    description:
      "Organized cable laying, labeling, and termination with documentation to prevent operational hazards.",
  },
  {
    icon: <Wrench className="h-10 w-10 text-primaryBlue" />,
    title: "Pneumatic & Hydraulic Setup",
    description:
      "Installation of pneumatic and hydraulic lines with leak-proof testing to maintain plant safety.",
  },
  {
    icon: <Network className="h-10 w-10 text-primaryBlue" />,
    title: "Industrial Networking",
    description:
      "Robust industrial network setup using Ethernet/IP, Modbus, and Profibus to ensure reliable communication.",
  },
  {
    icon: <Loader2 className="h-10 w-10 text-primaryBlue" />,
    title: "Commissioning & Testing",
    description:
      "Final loop checks and commissioning with safety verification to guarantee operational readiness.",
  },
];

const InstallationServices: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-primaryDark mb-4">
            Our Installation Services
          </h2>
          <p className="text-lg text-primaryDark max-w-2xl mx-auto">
            We offer a comprehensive suite of industrial automation installation services,
            designed to minimize risk and ensure smooth plant operations.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5, scale: 1.03 }}
              transition={{ duration: 0.3 }}
              className="relative bg-white p-6 rounded-2xl border border-gray-200 shadow-sm hover:shadow-lg transition-all cursor-pointer flex flex-col h-full"
            >
              <div className="flex items-center justify-center w-16 h-16 rounded-full bg-primaryBlue/10 mb-4">
                {service.icon}
              </div>
              <h3 className="text-xl font-semibold text-primaryDark mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-gray-600 flex-grow">{service.description}</p>

              {/* Optional "Learn More" Micro CTA on hover */}
              <div className="mt-4 text-right opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="text-primaryBlue font-medium text-sm hover:underline cursor-pointer">
                  Learn More →
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstallationServices;
