"use client";

import React from "react";
import { motion } from "framer-motion";

// Animations
const parentVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.25,
    },
  },
};

const fadeLeft = {
  hidden: { opacity: 0, x: 60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const fadeRight = {
  hidden: { opacity: 0, x: -60 },
  show: { opacity: 1, x: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const lineAnim = {
  hidden: { opacity: 0, scaleY: 0 },
  show: {
    opacity: 1,
    scaleY: 1,
    transition: { duration: 0.5, delay: 0.3, ease: "easeOut" },
  },
};

const MissionVision = () => {
  return (
    <section className="relative bg-white text-gray-800 py-24 px-6 md:px-10 lg:px-0">
      <motion.div
        className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16 relative"
        variants={parentVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.5 }}
      >
        {/* Mission */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-right space-y-5"
          variants={fadeLeft}
        >
          <h2 className="text-3xl font-bold uppercase tracking-wide text-gray-900">
            Our Mission
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md ml-auto">
            At <span className="text-blue-600 font-semibold">AH Engineering Services</span>,
            our mission is to deliver innovative, reliable, and efficient automation and instrumentation solutions that empower industries to achieve maximum productivity, enhanced safety, and operational excellence.
            <br /><br />
            We commit to building lasting partnerships through cutting-edge technology, expert engineering, and personalized service—setting new standards in industrial automation across Pakistan and beyond.
          </p>
          <blockquote className="italic text-gray-500 border-l-4 border-blue-500 pl-4">
            “Driven by precision, powered by trust.”
          </blockquote>
        </motion.div>

        {/* Divider Line */}
        <motion.div
          className="hidden md:block w-px h-64 bg-blue-500 rounded-full origin-center"
          variants={lineAnim}
        ></motion.div>

        {/* Vision */}
        <motion.div
          className="w-full md:w-1/2 text-center md:text-left space-y-5"
          variants={fadeRight}
        >
          <h2 className="text-3xl font-bold uppercase tracking-wide text-gray-900">
            Our Vision
          </h2>
          <p className="text-base md:text-lg text-gray-600 leading-relaxed max-w-md mr-auto">
            To become the most trusted name in industrial automation and instrumentation across South Asia by delivering exceptional value through innovation, reliability, and service excellence.
            <br /><br />
            We envision a future where every industry operates with precision, safety, and confidence—powered by solutions we provide.
          </p>
          <blockquote className="italic text-gray-500 border-l-4 border-blue-500 pl-4">
            “Empowering industries, inspiring innovation.”
          </blockquote>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default MissionVision;
