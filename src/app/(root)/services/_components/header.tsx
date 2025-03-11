"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  return (
    <section
      className="relative h-[70vh] flex items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-b-3xl"
      style={{
        backgroundImage: `url('/assets/images/servicesImages.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* Overlay for better text contrast */}
      <div className="absolute inset-0 bg-black opacity-50 rounded-b-3xl"></div>

      <div className="relative z-10 text-center px-6 max-w-4xl">
        {/* Headline Section */}
        <motion.h1
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
        >
          Innovating the Future of Industrial Automation
        </motion.h1>
        <motion.p
          className="text-lg sm:text-xl md:text-2xl mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.5 }}
        >
          AH Engineering Services provides cutting-edge solutions for industrial
          automation, commissioning, and field automation, tailored to your
          business needs.
        </motion.p>

        {/* Action Button */}
        <motion.a
          href="#services"
          className="inline-block py-3 px-8 bg-yellow-500 text-gray-900 font-semibold rounded-full shadow-lg hover:bg-yellow-400 transition duration-300"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1 }}
        >
          Discover Our Services
        </motion.a>
      </div>
    </section>
  );
};

export default Header;
