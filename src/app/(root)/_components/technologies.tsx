"use client";
import React from "react";
import { motion } from "framer-motion";
import "./technologies.scss";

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
    <section className="tech-section py-16">
      {/* Heading */}
      <div className="tech-header text-center mb-12">
        <h2 className="sectionHeading ">
          Technologies{" "}
          <span className="text-gray-600 font-normal block text-lg mt-1">
            We Are Expert In
          </span>
        </h2>
        <motion.p
          className="text-gray-700 max-w-2xl mx-auto mt-4 text-base"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Leveraging cutting-edge technologies, we deliver innovative solutions
          to drive operational excellence across industries.
        </motion.p>
      </div>

      {/* Marquee / Logo Strip */}
      <div className="tech-marquee overflow-hidden relative">
        <motion.div
          className="tech-marquee-track flex gap-12"
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            repeat: Infinity,
            repeatType: "loop",
            duration: 25,
            ease: "linear",
          }}
        >
          {technologies.concat(technologies).map((tech, index) => (
            <div
              key={index}
              className="tech-marquee-item flex items-center justify-center"
            >
              <img
                src={tech.logo}
                alt={tech.name}
                className="h-16 w-auto filter grayscale opacity-70 transition-all hover:opacity-100 hover:scale-105"
              />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default TechnologiesMarquee;
