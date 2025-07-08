"use client";
import React from "react";
import "./technologies.scss";
import { motion } from "framer-motion";

const technologies = [
  { name: "Siemens", logo: "/assets/images/siemens.svg" },
  { name: "Yokogawa", logo: "/assets/images/yokogaw.svg" },
  { name: "Honeywell", logo: "/assets/images/honeywell.svg" },
  { name: "Emerson", logo: "/assets/images/emerson.svg" },
  { name: "ABB", logo: "/assets/images/abb.svg" },
  { name: "WIKA", logo: "/assets/images/wika.svg" },
  { name: "YTC", logo: "/assets/images/ytc.svg" },
];

const TechnologiesMarquee: React.FC = () => {
  return (
    <section className="py-10">
      <div className="text-center">
        <motion.h2
          className="sectionHeading font-bold text-primaryDark"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8 }}
        >
          TECHNOLOGIES WE DEAL WITH
        </motion.h2>
        <motion.p
          className="mt-4 text-primaryDark max-w-2xl mx-auto"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -30 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          We leverage cutting-edge technologies to deliver innovative solutions
          and drive operational excellence.
        </motion.p>
      </div>

      <div className="marquee-container py-12">
        <motion.div
          className="marquee"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 50 }}
          transition={{ duration: 1 }}
        >
          {technologies.map((tech, index) => (
            <div key={index} className="marquee-item">
              <motion.img
                src={tech.logo}
                alt={tech.name}
                className="h-16 w-auto"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
              />
            </div>
          ))}
          {/* Duplicate the list for a seamless loop */}
          {technologies.map((tech, index) => (
            <div key={`copy-${index}`} className="marquee-item">
              <motion.img
                src={tech.logo}
                alt={tech.name}
                className="h-16 w-auto"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 20 }}
                transition={{ duration: 1, delay: 0.3 + index * 0.1 }}
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologiesMarquee;
