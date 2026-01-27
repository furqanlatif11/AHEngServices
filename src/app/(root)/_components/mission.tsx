"use client";

import { motion } from "framer-motion";
import { Target, Eye } from "lucide-react";

export default function MissionVision() {
  return (
    <section className="relative py-32 bg-white overflow-hidden">
      
      {/* Decorative background shape */}
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] bg-primaryBlue/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-primaryBlue/5 rounded-full blur-3xl" />

      <div className="customWidth relative z-10 px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT – STATEMENT PANEL */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
            viewport={{ once: true }}
          >
            <span className="inline-block text-sm uppercase tracking-widest text-primaryBlue font-medium mb-6">
              Why We Exist
            </span>

            <h2 className="text-5xl lg:text-5xl font-extrabold text-gray-900 leading-tight">
              Driven by Purpose.
              <span className="block text-primaryBlue">
                Focused on Impact.
              </span>
            </h2>

            <p className="mt-8 text-lg text-gray-600 max-w-xl leading-relaxed">
              Our mission and vision define how we engineer solutions today
              and how we shape the future of industrial automation tomorrow.
            </p>

            {/* Accent line */}
            <div className="mt-10 w-20 h-[3px] bg-primaryBlue" />
          </motion.div>

          {/* RIGHT – FLOATING CARDS */}
          <div className="relative space-y-12">

            {/* Mission */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="relative bg-white rounded-3xl p-10 border border-gray-200 shadow-lg"
            >
              <div className="absolute -top-6 -left-6 w-14 h-14 rounded-2xl bg-primaryBlue flex items-center justify-center shadow-md">
                <Target className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Mission
              </h3>

              <p className="text-gray-700 leading-relaxed">
                To deliver reliable, efficient, and innovative industrial
                automation and instrumentation solutions that enhance
                productivity, safety, and operational excellence.
              </p>

              <span className="block mt-6 text-sm font-medium text-primaryBlue">
                Precision in every system.
              </span>
            </motion.div>

            {/* Vision – offset for drama */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="relative bg-white rounded-3xl p-10 border border-gray-200 shadow-lg ml-10"
            >
              <div className="absolute -top-6 -left-6 w-14 h-14 rounded-2xl bg-primaryBlue flex items-center justify-center shadow-md">
                <Eye className="w-7 h-7 text-white" />
              </div>

              <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                Our Vision
              </h3>

              <p className="text-gray-700 leading-relaxed">
                To become South Asia’s most trusted industrial automation
                partner — setting benchmarks in engineering quality,
                innovation, and service excellence.
              </p>

              <span className="block mt-6 text-sm font-medium text-primaryBlue">
                Engineering the future.
              </span>
            </motion.div>

          </div>
        </div>
      </div>
    </section>
  );
}
