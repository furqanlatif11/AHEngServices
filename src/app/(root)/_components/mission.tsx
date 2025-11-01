"use client";
import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="relative py-20 bg-gradient-to-b ">
      <div className="customWidth  text-center">
         <h2 className="sectionHeading font-light text-primaryBlue mb-4">
           Our Mission{" "}
            <span className="font-normal text-gray-700">& Vision</span>
          </h2>

        <div className="relative grid md:grid-cols-2 gap-10 md:gap-20">
          {/* Central divider line */}
          <div className="hidden md:block absolute top-0 bottom-0 left-1/2 w-[2px] bg-gradient-to-b from-blue-400 via-blue-500 to-blue-400 rounded-full" />

          {/* Mission Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative bg-white border border-gray-200 rounded-3xl p-10 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-4">
              <div className="p-3 bg-blue-100 rounded-full">
                <Target className="text-blue-600 w-8 h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold text-primaryDark uppercase">
                Our Mission
              </h3>
              <p className="text-gray-700 leading-relaxed max-w-md">
                To deliver innovative, reliable, and efficient automation and
                instrumentation solutions that empower industries to achieve
                productivity, safety, and operational excellence.
              </p>
              <blockquote className="text-blue-600 italic font-medium border-r-4 border-blue-600 pr-4">
                “Driven by precision, powered by trust.”
              </blockquote>
            </div>
          </motion.div>

          {/* Vision Card */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
            className="relative bg-blue-600 text-white rounded-3xl p-10 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all"
          >
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-4">
              <div className="p-3 bg-white/20 rounded-full">
                <Eye className="w-8 h-8" />
              </div>
              <h3 className="text-2xl md:text-3xl font-bold uppercase">
                Our Vision
              </h3>
              <p className="text-white/90 leading-relaxed max-w-md">
                To become South Asia’s most trusted name in industrial
                automation—empowering industries through innovation, reliability,
                and service excellence.
              </p>
              <blockquote className="italic text-white/90 border-l-4 border-white/70 pl-4">
                “Empowering industries, inspiring innovation.”
              </blockquote>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
