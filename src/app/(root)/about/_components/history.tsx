"use client";

import ButtonLink from "@/app/_components/ui/button";
import { motion } from "framer-motion";
import React from "react";

const phases = [
  {
    phase: "Phase 01 – Foundation",
    title: "Built from the Ground Up",
    description:
      "Established in 1998, AH Engineering began with a clear mission: automate critical processes for local industries. With roots in control systems and instrumentation, we engineered reliability.",
    side: "left",
  },
  {
    phase: "Phase 02 – Expansion",
    title: "Nationwide Industrial Impact",
    description:
      "From sugar and textile to power plants and oil refineries, we scaled rapidly by offering custom-built solutions that industries could rely on. Our field teams became synonymous with quality and safety.",
    side: "right",
  },
  {
    phase: "Phase 03 – Today & Beyond",
    title: "Smart Systems, Real-Time Control",
    description:
      "With SCADA, IoT integration, and automation intelligence, we now design future-ready systems. Our vision is to empower every industrial unit with tech-driven optimization.",
    side: "left",
  },
];

export default function BlueprintReveal() {
  return (
    <section className="relative py-24 px-6 sm:px-12">
      <div className="text-center mb-16">
        <h2 className="sectionHeading text-primaryDark mb-4">Our Blueprint</h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Every great system starts with a plan. Here’s how AH Engineering
          evolved — phase by phase.
        </p>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Center vertical line */}
        <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primaryBlue/30 z-0"></div>

        <div className="space-y-20 relative z-10">
          {phases.map((item, idx) => {
            const isLeft = item.side === "left";
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`flex flex-col md:flex-row items-center ${
                  isLeft ? "md:flex-row" : "md:flex-row-reverse"
                } gap-10`}
              >
                <div className="md:w-1/2 p-6 bg-white rounded-2xl shadow-lg border-l-8 border-primaryBlue">
                  <h4 className="text-sm text-primaryBlue font-mono uppercase tracking-wide mb-2">
                    {item.phase}
                  </h4>
                  <h3 className="text-2xl font-bold text-primaryDark mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-md">{item.description}</p>
                </div>
                <div className="w-4 h-4 bg-primaryBlue rounded-full border-4 border-white shadow-lg z-10"></div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <section className="relative z-10 px-6 sm:px-12 pt-10 md:pt-16 pb-10">
        <div className="customWidth mx-auto bg-gradient-to-br from-primaryBlue/90 to-primaryBlue/60 text-white rounded-3xl shadow-2xl p-8 md:p-16 relative overflow-hidden">
          {/* Decorative graphics */}
          <div className="absolute top-0 right-0 opacity-10 rotate-45 text-[120px] md:text-[180px] font-bold tracking-wider leading-none select-none pointer-events-none">
            AH
          </div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center relative z-10"
          >
            <h3 className="sectionHeading  font-semibold mb-3">
              Ready to Elevate Your Operations?
            </h3>
            <p className="text-base md:text-lg mb-6 max-w-2xl mx-auto">
              Our experts are ready to help you implement automation solutions
              that deliver real-time efficiency, safety, and control. Let&apos;s
              shape the future of your industry together.
            </p>
            <ButtonLink
              variant="solid"
              link="/services"
              label="Know More About Our Services"
              className="bg-white w-48  text-primaryBlue hover:bg-gray-100 font-semibold px-8 py-6 text-base md:text-lg rounded-full transition-all"
            />
          </motion.div>
        </div>
      </section>
    </section>
  );
}
