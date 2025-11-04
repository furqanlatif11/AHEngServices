"use client";

import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="relative py-24 bg-gradient-to-b from-secondaryBlue via-white to-secondaryBlue overflow-hidden">
      {/* Subtle radial light overlay for depth */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,115,206,0.05)_0%,transparent_70%)] pointer-events-none" />

      <div className="customWidth text-center relative z-10">
        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="sectionHeading text-primaryBlue mb-3"
        >
          Our <span className="text-gray-800">Mission</span> & Vision
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="text-gray-600 max-w-2xl mx-auto mb-16 leading-relaxed"
        >
          We are committed to creating industrial automation solutions that
          enhance performance, ensure reliability, and inspire progress across
          every sector we serve.
        </motion.p>

        {/* Cards Grid */}
        <div className="relative grid md:grid-cols-2 gap-10 md:gap-20">
          {/* Center Divider Line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[1.5px] bg-gradient-to-b from-transparent via-gray-200 to-transparent" />

          {/* Mission Card */}
          <motion.div
           
            className="relative bg-white/90 border border-gray-100 rounded-3xl p-10 shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_25px_rgba(0,115,206,0.15)] hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-5">
              <div className="p-3 bg-primaryBlue/10 rounded-full">
                <Target className="text-primaryBlue w-8 h-8" />
              </div>

              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 uppercase">
                Our Mission
              </h3>

              <p className="text-gray-700 leading-relaxed max-w-md">
                To deliver innovative, reliable, and efficient automation and
                instrumentation solutions that empower industries to achieve
                productivity, safety, and operational excellence.
              </p>

              <blockquote className="text-primaryBlue italic font-medium border-r-4 border-primaryBlue/70 pr-4">
                “Driven by precision, powered by trust.”
              </blockquote>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            
            className="relative bg-white/90 border border-gray-100 rounded-3xl p-10 shadow-[0_6px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_25px_rgba(0,115,206,0.15)] hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-5">
              <div className="p-3 bg-primaryBlue/10 rounded-full">
                <Eye className="w-8 h-8 text-primaryBlue" />
              </div>

              <h3 className="text-2xl md:text-3xl font-semibold text-gray-900 uppercase">
                Our Vision
              </h3>

              <p className="text-gray-700 leading-relaxed max-w-md">
                To become South Asia’s most trusted name in industrial
                automation — empowering industries through innovation,
                reliability, and service excellence.
              </p>

              <blockquote className="italic text-primaryBlue border-l-4 border-primaryBlue/70 pl-4">
                “Empowering industries, inspiring innovation.”
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
