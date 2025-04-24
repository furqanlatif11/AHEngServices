'use client';

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";  // Import framer motion

const About: React.FC = () => {
  return (
    <section
      className="py-16 bg-gray-100 rounded-bl-3xl rounded-br-3xl"
      style={{
        backgroundImage: `url('/assets/images/AHEAboutBackground.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="customWidth mx-auto px-6">
        {/* Grid Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-0 md:gap-12 items-center mt-10 text-center md:text-start md:mt-0">
          {/* Left Side - About Text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="sectionHeading font-semibold text-white mb-4">
              About AH Engineering Services
            </h3>
            <p className="text-white text-lg mb-6">
              AH Engineering Services specializes in industrial automation,
              commissioning, and field automation. With years of expertise, we
              provide state-of-the-art solutions tailored to your needs.
            </p>
          </motion.div>

          {/* Right Side - Overlapping Images */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[400px] flex justify-center items-center"
          >
            <div className="relative w-3/4 h-[300px]">
              <Image
                src="/assets/images/Planning.png"
                alt="Industrial Work"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-lg"
              />
            </div>
            <div className="absolute w-1/2 h-[200px] -bottom-10 right-25 md:-right-10">
              <Image
                src="/assets/images/Commisioning.png"
                alt="Automation Process"
                layout="fill"
                objectFit="cover"
                className="rounded-lg shadow-lg border-4 border-white"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
