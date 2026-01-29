"use client";

import React from "react";
import { motion } from "framer-motion";
import { FiShield, FiZap, FiActivity, FiUsers } from "react-icons/fi";

const stats = [
  { id: 1, value: "1000+", label: "Downtime Incidents Prevented" },
  { id: 2, value: "99%", label: "Process Accuracy Achieved" },
  { id: 3, value: "25+", label: "Industries Covered" },
  { id: 4, value: "20+", label: "Years of Engineering Experience" },
];

const riskCards = [
  {
    id: 1,
    icon: <FiShield className="w-6 h-6 text-primaryBlue" />,
    title: "Safety Risks",
    description:
      "We anticipate and eliminate potential safety hazards during commissioning to protect your team and equipment.",
  },
  {
    id: 2,
    icon: <FiZap className="w-6 h-6 text-primaryBlue" />,
    title: "Control Failures",
    description:
      "Engineers verify every PLC, SCADA, and automation sequence to prevent operational errors.",
  },
  {
    id: 3,
    icon: <FiActivity className="w-6 h-6 text-primaryBlue" />,
    title: "Process Deviations",
    description:
      "We simulate real operating scenarios to ensure your processes run accurately and efficiently from day one.",
  },
  {
    id: 4,
    icon: <FiUsers className="w-6 h-6 text-primaryBlue" />,
    title: "Operational Downtime",
    description:
      "Through structured commissioning, we minimize startup delays and maximize production uptime.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="customWidth mx-auto px-6 lg:px-0 text-center">
        {/* Heading */}
        <motion.h2
          className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          Why Plants Rely on Us
        </motion.h2>
        <motion.p
          className="text-gray-700 max-w-2xl mx-auto mb-12 text-lg"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
        >
          Every plant has risks — from control errors to downtime. Our engineers anticipate and prevent them, ensuring your operations run smoothly and safely.
        </motion.p>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {stats.map((stat) => (
            <div
              key={stat.id}
              className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition p-6 text-center"
            >
              <h3 className="text-3xl font-extrabold text-primaryBlue">
                {stat.value}
              </h3>
              <p className="text-sm text-gray-700 mt-1">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Risk Prevention Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {riskCards.map((card, index) => (
            <motion.div
              key={card.id}
              className="bg-white rounded-2xl shadow-md border border-gray-200 p-6 cursor-default overflow-hidden group relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              {/* Icon */}
              <div className="w-12 h-12 flex items-center justify-center bg-primaryBlue/10 rounded-full mb-4">
                {card.icon}
              </div>

              {/* Title */}
              <h4 className="text-lg font-semibold text-gray-900">{card.title}</h4>

              {/* Short description (default view) */}
              <p className="text-gray-600 text-sm mt-2 font-medium">
                {card.description.split(".")[0]}.
              </p>

              {/* Full description overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-white/95 backdrop-blur-sm p-6 flex flex-col justify-center items-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {card.title}
                </h4>
                <p className="text-gray-700 text-sm">{card.description}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
