"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaTools, FaIndustry, FaRobot, FaAward } from "react-icons/fa";

const stats = [
  { id: 1, value: "1500+", label: "Projects Completed" },
  { id: 2, value: "99%", label: "Client Retention" },
  { id: 3, value: "20+", label: "Industries Covered" },
  { id: 4, value: "25+", label: "Years in Business" },
];

const features = [
  {
    id: 1,
    icon: <FaTools size={24} />,
    title: "Certified Experts",
    description:
      "Engineers with deep domain knowledge and hands-on field experience.",
  },
  {
    id: 2,
    icon: <FaIndustry size={24} />,
    title: "Industrial Edge",
    description:
      "Built for industries with real-time automation and smart systems.",
  },
  {
    id: 3,
    icon: <FaRobot size={24} />,
    title: "Future-Ready Tech",
    description:
      "We embrace AI, IoT, and ML for next-gen industrial intelligence.",
  },
  {
    id: 4,
    icon: <FaAward size={24} />,
    title: "Trust-Winning Legacy",
    description:
      "Recognized for quality, reliability, and impactful innovation.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20">
      <div className="customWidth mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-end">
        {/* Right: Feature Cards */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {features.map((feature) => (
            <motion.div
              key={feature.id}
              className="bg-white hover:bg-primaryBlue hover:text-white shadow-md hover:shadow-xl transition duration-300 rounded-xl p-6 flex flex-col gap-3 group"
              whileHover={{ scale: 1.03 }}
            >
              <div className="text-primaryBlue group-hover:text-white">
                {feature.icon}
              </div>
              <h4 className="text-lg font-semibold">{feature.title}</h4>
              <p className="text-sm text-primaryDark group-hover:text-white">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
        {/* Left: Text and Stats */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="sectionHeading  font-bold text-primaryDark leading-tight mb-6">
            What Makes Us Different?
          </h2>
          <p className="text-primaryDark text-lg mb-10">
            From custom-built automation to AI-powered solutions, our end-to-end
            services help industries work smarter, safer, and faster.
          </p>

          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="bg-white/80 backdrop-blur-md shadow-lg rounded-xl p-6 text-center border border-gray-200 hover:shadow-xl transition duration-300"
              >
                <h3 className="text-3xl font-extrabold text-primaryDark">
                  {stat.value}
                </h3>
                <p className="text-sm text-primaryDark mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
