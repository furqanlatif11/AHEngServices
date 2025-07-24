"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.3,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

const Mission: React.FC = () => {
  return (
    <section className="relative bg-white text-gray-800 py-24 px-6 lg:px-0">
      <div className="relative max-w-5xl mx-auto z-10">
       

        {/* Heading and Paragraph */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
        >
          <motion.h2
            className="sectionHeading font-bold text-center uppercase tracking-wide text-gray-900"
            variants={item}
          >
            Our Mission
          </motion.h2>

          <motion.p
            className="mt-6 text-center max-w-3xl mx-auto text-base md:text-lg text-gray-600 leading-relaxed"
            variants={item}
          >
            At <span className="text-blue-600 font-semibold">AH Engineering Services</span>, our mission is to deliver innovative, reliable, and efficient automation and instrumentation solutions that empower industries to achieve maximum productivity, enhanced safety, and operational excellence.
            <br /><br />
            We commit to building lasting partnerships through cutting-edge technology, expert engineering, and personalized service—setting new standards in industrial automation across Pakistan and beyond.
          </motion.p>

          <motion.blockquote
            className="italic text-center text-lg text-gray-500 mt-10 max-w-2xl mx-auto border-l-4 border-blue-500 pl-6"
            variants={item}
          >
            “Driven by precision, powered by trust.”
          </motion.blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default Mission;
