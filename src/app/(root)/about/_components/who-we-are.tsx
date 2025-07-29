"use client";

import React from "react";
import { motion } from "framer-motion";
import { Wrench, BrainCircuit, Settings, BadgeCheck } from "lucide-react";
import Link from "next/link";

const items = [
  {
    icon: <Wrench className="w-6 h-6 text-primaryBlue" />,
    title: "Automation & Control",
    text: "Deep integration expertise with all major OEMs. We deliver smart, scalable industrial automation systems.",
  },
  {
    icon: <BrainCircuit className="w-6 h-6 text-primaryBlue" />,
    title: "Digital Transformation",
    text: "We’re reshaping industries with data-driven digitalization and Industry 4.0-ready solutions.",
  },
  {
    icon: <Settings className="w-6 h-6 text-primaryBlue" />,
    title: "Engineering Innovation",
    text: "From design to commissioning, we solve tough technical problems with precision and creativity.",
  },
  {
    icon: <BadgeCheck className="w-6 h-6 text-primaryBlue" />,
    title: "20+ Years of Trust",
    text: "Decades of proven excellence and long-term client partnerships across oil & gas, power & manufacturing.",
  },
];

const WhoWeAre: React.FC = () => {
  return (
    <section className="relative bg-gray-50 py-24 px-6 lg:px-12 overflow-hidden">
      {/* Background Accent Layers */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-white opacity-70 pointer-events-none z-0" />
      <div className="absolute bottom-0 right-0 w-2/3 h-1/2 bg-primaryBlue opacity-5 rounded-tl-[6rem] pointer-events-none z-0" />

      <div className="relative z-10 customWidth mx-auto grid lg:grid-cols-2 gap-16 items-start">
        {/* Left side title block */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <span className="bg-secondaryBlue text-primaryBlue text-xs font-bold px-4 py-2 rounded-full shadow-sm uppercase tracking-widest inline-block">
            Who We Are
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-primaryDark mt-6 leading-tight">
            <span className="text-primaryBlue">AH Engineering</span> —
            Pioneering Industrial Transformation
          </h2>
          <p className="mt-6 text-gray-700 text-lg max-w-md">
            We&apos;re more than engineers — we’re partners in building the
            future. From automation to digital strategy, we deliver innovation
            with unmatched precision.
          </p>
          <Link
            href="/service/installation"
            className="inline-block mt-8 bg-primaryBlue hover:bg-primaryDark text-white px-6 py-3 rounded-lg font-semibold shadow-md hover:scale-105 transition-all"
          >
            Learn More About Our Services
          </Link>
        </motion.div>

        {/* Right side: info cards */}
        <div className="grid sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
              className="bg-white border border-gray-200 hover:border-primaryBlue p-6 rounded-xl shadow-sm hover:shadow-md transition-all group relative"
            >
              <div className="flex items-center gap-4 mb-3">
                <div className="bg-secondaryBlue p-2 rounded-md">
                  {item.icon}
                </div>
                <h4 className="text-lg font-semibold text-primaryDark group-hover:text-primaryBlue transition">
                  {item.title}
                </h4>
              </div>
              <p className="text-gray-600 text-sm">{item.text}</p>
              {/* Decorative floating step number */}
              <span className="absolute top-4 right-6 text-5xl text-gray-100 font-bold select-none">
                {i + 1}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
