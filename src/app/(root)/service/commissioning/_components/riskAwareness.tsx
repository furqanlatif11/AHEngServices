"use client";

import React from "react";
import { FiAlertTriangle, FiZap, FiActivity, FiClock } from "react-icons/fi";
import { motion } from "framer-motion";

const risks = [
  {
    icon: FiAlertTriangle,
    title: "Logic & Control Errors",
    description:
      "Incorrect PLC logic or control sequences can lead to unexpected trips or downtime. We validate every logic path under real plant conditions.",
  },
  {
    icon: FiZap,
    title: "Instrument Calibration Issues",
    description:
      "Sensors or transmitters out of calibration can cause process deviations. We verify instruments under live conditions to prevent errors.",
  },
  {
    icon: FiActivity,
    title: "Interlock Failures",
    description:
      "Safety and operational interlocks must function correctly. We rigorously test each interlock scenario to protect equipment and personnel.",
  },
  {
    icon: FiClock,
    title: "Startup Delays & Downtime",
    description:
      "Uncoordinated commissioning can prolong downtime. We plan and execute step-by-step, ensuring smooth transitions from installation to production.",
  },
];

const RiskCard = ({ icon: Icon, title, description }: typeof risks[0]) => {
  return (
    <motion.div
      className="bg-white rounded-xl shadow-md p-6 flex flex-col gap-4 cursor-default hover:shadow-lg transition-shadow duration-300"
      whileHover={{ y: -5 }}
    >
      <div className="w-12 h-12 flex items-center justify-center bg-primaryBlue/10 rounded-full">
        <Icon className="text-primaryBlue w-6 h-6" />
      </div>
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
};

const RiskAwarenessSection: React.FC = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="customWidth mx-auto px-6 lg:px-0 text-center">
        <motion.h2
          className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          What Can Go Wrong During Commissioning?
        </motion.h2>
        <motion.p
          className="text-gray-700 max-w-2xl mx-auto mb-12"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Commissioning is the highest-risk phase in plant automation. These are the most common issues we prevent before your system goes live.
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {risks.map((risk, i) => (
            <RiskCard
              key={i}
              icon={risk.icon}
              title={risk.title}
              description={risk.description}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default RiskAwarenessSection;
