"use client";

import React from "react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  const services = [
    { value: "98%", label: "Efficiency Increase" },
    { value: "200+", label: "Projects Completed" },
    { value: "15+", label: "Years Experience" },
    { value: "24/7", label: "Support Available" },
  ];
  return (
    <>
      <section
        className="relative h-[80vh] flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-b-3xl"
        style={{
          backgroundImage: `url('/assets/images/PLCCoverImage.webp')`,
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
            Precision PLC Programming for Industrial Automation
          </motion.h1>
          <motion.p
            className="text-base sm:text-xl md:text-base mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            At A.H. Engineering Services, we specialize in Programmable Logic
            Controller (PLC) programming for industrial automation. Our expert
            programmers and engineers ensure that your PLC-based control systems
            are fully optimized for the best performance, reliability, and
            flexibility, whether you are dealing with a new installation, system
            upgrade, or troubleshooting.
          </motion.p>

          {/* Action Buttons */}
          <div className="flex  justify-center">
            <motion.a
              href=""
              className="font-sans flex justify-center gap-2 items-center px-6 py-2 shadow-xl text-base text-gray-50  backdrop-blur-md lg:font-semibold border-gray-50 relative z-10 overflow-hidden border-2 rounded-full group before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FFFFFF] hover:text-black before:-z-10 before:aspect-square before:hover:scale-200 before:hover:duration-500"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 1 }}
            >
              Contact Us
            </motion.a>
          </div>
        </div>
      </section>
    </>
  );
};

export default Header;
