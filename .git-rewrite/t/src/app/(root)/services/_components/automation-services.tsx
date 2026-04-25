"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaMicrochip, FaCogs, FaRobot, FaNetworkWired } from "react-icons/fa"; // Example icons
import Link from "next/link";

const services = [
  {
    icon: <FaMicrochip className="text-5xl text-blue-600" />,
    title: "PLC Programming",
    description:
      "Custom PLC programming solutions to optimize industrial automation.",
  },
  {
    icon: <FaCogs className="text-5xl text-blue-600" />,
    title: "SCADA Systems",
    description:
      "Supervisory control and data acquisition for seamless monitoring.",
  },
  {
    icon: <FaRobot className="text-5xl text-blue-600" />,
    title: "Robotics Integration",
    description: "Automate processes with cutting-edge robotic solutions.",
  },
  {
    icon: <FaNetworkWired className="text-5xl text-blue-600" />,
    title: "Industrial Networking",
    description: "Secure and efficient industrial communication networks.",
  },
];

const AutomationServices: React.FC = () => {
  return (
    <section className="customWidth py-16 px-6 ">
      {/* Section Title */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-8">
        <h2 className="text-4xl font-bold text-gray-900">
          Our Comprehensive Automation Services
        </h2>
        <p className="mt-4 text-lg text-gray-700">
        We deliver comprehensive industrial automation solutions customized to meet your industry&apos;s unique needs, ensuring you stay ahead in today&apos;s fast-changing manufacturing landscape.

        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg  flex flex-col"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            {/* Icon */}
            <div className="mb-4">{service.icon}</div>

            {/* Title */}
            <h3 className="text-2xl font-semibold text-primaryDark">
              {service.title}
            </h3>

            {/* Description */}
            <p className="text-primaryDark text-lg mt-2">{service.description}</p>

            {/* Learn More Button */}
            <Link
              href="/about"
              className="mt-4 px-5 py-2 bg-primaryBlue text-center text-white font-medium rounded-full shadow-md hover:bg-blue-500 transition duration-300"
            >
              Learn More
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AutomationServices;
