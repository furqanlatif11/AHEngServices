"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion"; // Import framer motion

const About: React.FC = () => {
  return (
    <section
      className="relative py-20 bg-gray-900 text-white rounded-br-[5rem]"
      style={{
        backgroundImage: `url('/assets/images/AHEAboutBackground.webp')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-0 rounded-br-[5rem]" />

      <div className="relative z-10 customWidth mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          {/* Left - Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <h2 className="text-3xl md:text-4xl font-bold leading-snug">
              About{" "}
              <span className="text-primaryBlue">AH Engineering Services</span>
            </h2>
            <p className="text-lg text-gray-200">
              AH Engineering Services specializes in industrial automation,
              commissioning, and field services. We deliver advanced solutions
              tailored to your specific operational needs, driven by years of
              hands-on industry expertise.
            </p>

            {/* Creative Floating Info Box */}
            <div className="grid grid-cols-2 gap-4 text-sm text-gray-100">
              <div className="bg-primaryBlue/20 p-4 rounded-xl border border-primaryBlue backdrop-blur-md">
                <span className="block text-xl font-bold">10+</span>
                <span className="text-sm">Years of Experience</span>
              </div>
              <div className="bg-primaryBlue/20 p-4 rounded-xl border border-primaryBlue backdrop-blur-md">
                <span className="block text-xl font-bold">50+</span>
                <span className="text-sm">Projects Completed</span>
              </div>
            </div>
          </motion.div>

          {/* Right - Image Stack */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative w-full h-[400px] flex justify-center"
          >
            <div className="relative w-4/5 h-[280px] rounded-xl overflow-hidden shadow-lg transform rotate-1">
              <Image
                src="/assets/images/Planning.png"
                alt="Planning"
                layout="fill"
                objectFit="cover"
                className="rounded-xl"
              />
            </div>
            <div className="absolute w-2/3 h-[200px] -bottom-12 right-5 rounded-xl overflow-hidden shadow-xl border-4 border-white transform -rotate-2">
              <Image
                src="/assets/images/Commisioning.png"
                alt="Commissioning"
                layout="fill"
                objectFit="cover"
                className="rounded-xl"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
