"use client";

import React from "react";
import { motion } from "framer-motion";
import ContactButton from "@/app/_components/ui/contact-button";

interface StatItem {
  value: string;
  label: string;
}

interface HeaderProps {
  title?: string;
  subtitle?: string;
  stats?: StatItem[];
  backgroundImage?: string;
}

const defaultStats: StatItem[] = [
  { value: "98%", label: "Efficiency Increase" },
  { value: "1000+", label: "Projects Completed" },
  { value: "25+", label: "Years Experience" },
  { value: "24/7", label: "Support Available" },
];

const Header: React.FC<HeaderProps> = ({
  title = "Innovating the Future of Industrial Automation",
  subtitle = "A. H. Engineering Services provides cutting-edge automation, commissioning, and field solutions tailored to elevate your industrial operations.",
  stats = defaultStats,
  backgroundImage = "/assets/images/servicesImages.webp",
}) => {
  return (
    <section
      className="relative flex flex-col items-center justify-center  max-h-[75vh] my-20 sm:mt-24 mx-4 sm:mx-8 lg:mx-16 rounded-3xl overflow-hidden  text-white"
      style={{
        backgroundImage: `url('${backgroundImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "top",
      }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-[1px]" />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-3xl mx-auto pt-10 sm:pt-16 pb-8">
        {/* Hero Title */}
        <motion.h1
          className="text-3xl sm:text-5xl md:text-4xl mb-5 leading-snug font-bold"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          {title}
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          className="text-sm sm:text-lg md:text-lg text-gray-200 max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
        >
          {subtitle}
        </motion.p>

        {/* CTA Button */}
        <motion.div
          className="flex justify-center gap-3 sm:gap-4 mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 0.8 }}
        >
          <ContactButton dark className="mt-6" />
        </motion.div>

        {/* Stats */}
        <motion.div
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 justify-center mt-6 border-t border-white/20 pt-6 sm:pt-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
        >
          {stats.map((item, index) => (
            <div key={index} className="flex flex-col items-center">
              <h2 className="text-3xl sm:text-4xl font-bold text-white/90 drop-shadow-lg">
                {item.value}
              </h2>
              <p className="text-sm sm:text-base text-gray-200 mt-1">{item.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Header;
