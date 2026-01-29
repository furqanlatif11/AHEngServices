"use client";

import { Wrench, Eye, Settings, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const commissioningSteps = [
  {
    icon: <Eye className="text-primaryBlue w-6 h-6" />,
    title: "System Inspection",
    risk: "Undetected system issues can cause startup failures.",
    description:
      "We perform thorough inspections to verify equipment integrity, connections, and readiness before commissioning. Potential faults are identified and mitigated before startup.",
  },
  {
    icon: <Settings className="text-primaryBlue w-6 h-6" />,
    title: "Configuration & Setup",
    risk: "Incorrect configurations can lead to operational errors.",
    description:
      "We configure and calibrate PLCs, sensors, and instruments according to your process requirements. Every setting is validated to prevent process deviations and downtime.",
  },
  {
    icon: <Wrench className="text-primaryBlue w-6 h-6" />,
    title: "Testing & Simulation",
    risk: "Unverified systems may trip or behave unpredictably.",
    description:
      "We run full-scale operational tests and simulate critical scenarios to ensure safe, predictable system performance under all expected operating conditions.",
  },
  {
    icon: <ShieldCheck className="text-primaryBlue w-6 h-6" />,
    title: "Safety & Handover",
    risk: "Incomplete handover can compromise safety and productivity.",
    description:
      "Final safety checks, operational verification, and complete documentation are provided to hand over a fully trusted system to your operations team.",
  },
];

export default function WhatWeDoCommissioning() {
  return (
    <section className="bg-gray-50 py-20 px-6 md:px-12">
      <div className=" mx-auto max-w-7xl text-center mb-12">
        <h2 className="sectionHeading text-3xl lg:text-4xl font-bold text-dark">
          Commissioning Services — Risk Managed
        </h2>
        <p className="mt-4 text-gray-700 max-w-2xl mx-auto text-lg">
          Every step of commissioning has potential pitfalls. We plan, test, and execute to eliminate operational risks and ensure your plant runs smoothly from day one.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {commissioningSteps.map((step, index) => (
          <motion.div
            key={index}
            className="relative bg-white rounded-2xl shadow-md p-6 border border-gray-200 cursor-pointer overflow-hidden group"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            {/* Icon */}
            <div className="w-12 h-12 flex items-center justify-center bg-primaryBlue/10 rounded-full mb-4">
              {step.icon}
            </div>

            {/* Title */}
            <h4 className="font-semibold text-lg text-primaryBlue">{step.title}</h4>

            {/* Risk (default view) */}
            <p className="mt-2 text-gray-600 text-sm leading-relaxed font-medium">
              ⚠ {step.risk}
            </p>

            {/* Description (hover overlay) */}
            <motion.div
              className="absolute inset-0 bg-white/95 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            >
              <h4 className="font-semibold text-lg text-primaryBlue mb-2">{step.title}</h4>
              <p className="text-gray-700 text-sm">{step.description}</p>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
