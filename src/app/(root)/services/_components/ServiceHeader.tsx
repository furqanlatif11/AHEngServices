"use client";

import React from "react";
import { motion } from "framer-motion";
import ContactButton from "@/app/_components/ui/contact-button";

interface ServiceHeaderProps {
  title: string;
  description: string;
  backgroundImage: string;
  showButton?: boolean; // optional CTA
  stats?: { value: string; label: string }[]; // optional stats
}

const ServiceHeader: React.FC<ServiceHeaderProps> = ({
  title,
  description,
  backgroundImage,
  showButton = true,
  stats,
}) => {
  return (
    <section
      className="relative flex flex-col items-center justify-center min-h-[85vh] 
      mt-24 mx-6 sm:mx-10 lg:mx-16 rounded-3xl overflow-hidden 
      text-white"
      style={{
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 py-16 max-w-4xl mx-auto">
        {/* Title */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-semibold mb-6 leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {title}
        </motion.h1>

        {/* Description */}
        <motion.p
          className="text-base sm:text-lg md:text-xl mb-10 text-gray-200 leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          {description}
        </motion.p>

        {/* Contact Button */}
        {showButton && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 0.8 }}
          >
            <ContactButton dark label="Get in Touch" />
          </motion.div>
        )}

        {/* Optional Stats */}
        {stats && stats.length > 0 && (
          <motion.div
            className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 justify-center"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 1 }}
          >
            {stats.map((stat, idx) => (
              <div key={idx} className="flex flex-col items-center">
                <h2 className="text-3xl sm:text-4xl font-bold text-white drop-shadow-lg">
                  {stat.value}
                </h2>
                <p className="text-sm sm:text-base text-gray-200 mt-1">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        )}
      </div>

      {/* Bottom Gradient Border */}
      <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 opacity-70" />
    </section>
  );
};

export default ServiceHeader;
