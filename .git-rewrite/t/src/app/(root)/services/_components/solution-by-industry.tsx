"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  FaIndustry,
  FaFlask,
  FaBolt,
  FaUtensils,
  FaGasPump,
  FaCogs,
} from "react-icons/fa";

const industries = [
  {
    title: "Food & Beverages",
    icon: <FaUtensils size={28} />,
    description:
      "Enhancing quality, efficiency, and traceability in food production processes.",
  },
  {
    title: "Oil & Gas",
    icon: <FaGasPump size={28} />,
    description:
      "Reliable SCADA and control systems for safe and efficient operations.",
  },
  {
    title: "Pharmaceuticals",
    icon: <FaFlask size={28} />,
    description:
      "Precision control for compliance, safety, and high-speed production.",
  },
  {
    title: "Energy & Utilities",
    icon: <FaBolt size={28} />,
    description:
      "Smart grid solutions and power monitoring for optimized performance.",
  },
  {
    title: "Textiles & Manufacturing",
    icon: <FaIndustry size={28} />,
    description:
      "Custom automation for assembly lines, packaging, and process control.",
  },
  {
    title: "HVAC & Building Automation",
    icon: <FaCogs size={28} />,
    description:
      "Integrated systems for temperature, lighting, and energy savings.",
  },
];

const SolutionByIndustry = () => {
  return (
    <section className="py-20">
      <div className=" customWidth mx-auto px-6 text-center">
        <motion.h2
          className="sectionHeading font-bold text-primaryDark"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          Solutions by Industry
        </motion.h2>
        <p className="text-primaryDark mt-4 max-w-2xl mx-auto">
          From oil fields to food factories, we deliver smart, scalable
          automation tailored to your industry&rsquo;s challenges.
        </p>

        <div className="grid md:grid-cols-3 gap-8 mt-16 text-left">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              className="bg-blue-50 p-6 rounded-xl shadow hover:shadow-lg transition duration-300"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="bg-primaryBlue text-white p-3 rounded-full w-fit mb-4">
                {industry.icon}
              </div>
              <h3 className="text-xl font-bold text-primaryDark">
                {industry.title}
              </h3>
              <p className="text-primaryDark mt-2">{industry.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SolutionByIndustry;
