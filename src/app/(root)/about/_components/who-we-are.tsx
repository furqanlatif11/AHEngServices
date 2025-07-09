"use client";

import React from "react";
import { motion } from "framer-motion";

const paragraphs = [
  "AH Engineering Services is a leading name in industrial automation, instrumentation, and digital transformation. With nearly 30 years of experience, we’ve been at the forefront of delivering cutting-edge engineering solutions to industries worldwide, especially in the oil & gas, power, and manufacturing sectors.",
  "Our strength lies in deep expertise in automation, control systems, and electrical solutions — and our ability to seamlessly integrate equipment from all major OEMs. We focus on innovation, reliability, and technical excellence to solve complex challenges and deliver tailored solutions that improve efficiency, safety, and productivity.",
  "As industries evolve in the Industry 4.0 era, we’re leading the shift toward smart automation and digitalization. Beyond traditional project delivery, we focus on long-term partnerships with clients and tech providers to co-create scalable, cost-effective, and future-ready solutions.",
  "At AH Engineering Services, we don’t just deliver projects — we build trust, drive innovation, and shape the future of industry.",
];

const WhoWeAre: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-b from-white via-gray-50 to-secondaryBlue py-20 px-6 overflow-hidden">
      {/* Decorative left accent bar */}
      <div className="absolute top-0 left-0 w-1 bg-primaryBlue h-full opacity-10" />

      <div className="customWidth mx-auto relative z-10">
        {/* Title with section badge */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-10 items-center gap-4"
        >
          <span className="bg-secondaryBlue  text-primaryBlue text-sm font-semibold px-3 py-2 rounded-sm shadow">
            WHO WE ARE
          </span>
          <h2 className="sectionHeading mt-4 font-bold text-primaryDark">
            Building the Future of Industry
          </h2>
        </motion.div>

        {/* Paragraphs with subtle hover and animation */}
        <div className="space-y-8">
          {paragraphs.map((para, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: idx * 0.2 }}
              className="group bg-white border-l-4 border-transparent hover:border-primaryBlue transition-all rounded-lg p-6 shadow-sm hover:shadow-md"
            >
              <p className="text-gray-700 group-hover:text-primaryDark transition duration-300">
                {para}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Optional: Call to Action */}
        {/* <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="mt-12 text-center"
        >
          <a
            href="/about"
            className="inline-block bg-primaryBlue hover:bg-primaryDark text-white px-6 py-3 rounded-full font-medium transition-all shadow-lg hover:scale-105"
          >
            Learn More About Us
          </a>
        </motion.div> */}
      </div>
    </section>
  );
};

export default WhoWeAre;
