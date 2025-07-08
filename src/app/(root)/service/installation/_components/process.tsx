"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaClipboardList, FaTools, FaCogs, FaCheckCircle } from "react-icons/fa";

// Define steps for the installation process
const steps = [
  {
    id: 1,
    title: "Planning & Assessment",
    description:
      "We analyze your site requirements and create a custom installation roadmap to ensure seamless execution.",
    icon: <FaClipboardList className="text-4xl text-primaryBlue" />,
  },
  {
    id: 2,
    title: "Equipment Installation",
    description:
      "Our team expertly installs and integrates industrial components, ensuring precise wiring and system compatibility.",
    icon: <FaTools className="text-4xl text-primaryBlue" />,
  },
  {
    id: 3,
    title: "System Configuration & Testing",
    description:
      "We configure software, calibrate hardware, and conduct thorough testing to ensure optimal performance.",
    icon: <FaCogs className="text-4xl text-primaryBlue" />,
  },
  {
    id: 4,
    title: "Final Commissioning & Training",
    description:
      "Once installed, we provide on-site commissioning and staff training, ensuring smooth and safe operations.",
    icon: <FaCheckCircle className="text-4xl text-primaryBlue" />,
  },
];

const InstallationProcess: React.FC = () => {
  return (
    <section className="py-16" style={{backgroundImage: "url('/assets/images/installationProcessImage.webp')", backgroundSize: 'cover'}}>
      <div className="customWidth mx-auto px-6">
        {/* Section Header */}
        <motion.h2
          className="sectionHeading font-bold text-center text-white mb-12"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Installation Process
        </motion.h2>

        {/* Process Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8 lg:gap-x-16">
          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              className="flex items-start space-x-6 bg-white p-6 rounded-lg shadow-lg hover:shadow-2xl transition  duration-300"
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              {/* Icon */}
              <div className="flex-shrink-0">{step.icon}</div>
              
              {/* Step Details */}
              <div>
                <h3 className="text-2xl font-semibold text-primaryDark">{step.title}</h3>
                <p className="mt-2 text-primaryDark">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default InstallationProcess;
