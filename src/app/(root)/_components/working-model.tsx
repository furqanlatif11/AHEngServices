"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const workingModels = [
  {
    title: "Consultation & Planning",
    description:
      "Understanding client requirements, conducting site surveys, and analyzing feasibility.",
    img: "/assets/images/Planning.png",
    points: [
      "Requirement Analysis",
      "Feasibility Studies",
      "Risk Assessment",
      "Budget & Resource Allocation",
    ],
    details:
      "We begin with strategic consultation and groundwork to ensure the project aligns with your goals, safety protocols, and budget.",
  },
  {
    title: "System Design & Development",
    description:
      "Detailed schematics, control systems programming, and hardware-software alignment.",
    img: "/assets/images/SystemDesign.png",
    points: [
      "PLC & HMI Programming",
      "SCADA Integration",
      "Circuit Prototyping",
      "Safety Compliance",
    ],
    details:
      "Building the brain of your automation solution through intelligent software and secure hardware designs.",
  },
  {
    title: "Installation & Commissioning",
    description:
      "Deploying systems onsite, calibrating instruments, and verifying real-time control loops.",
    img: "/assets/images/Commisioning.png",
    points: [
      "Sensor Calibration",
      "Field Testing",
      "Network Setup",
      "System Integration",
    ],
    details:
      "Our team ensures smooth installation, troubleshooting, and readiness of all connected systems.",
  },
  {
    title: "Monitoring & Maintenance",
    description:
      "Ensuring longevity through real-time monitoring, predictive maintenance, and optimization.",
    img: "/assets/images/Maintenance.png",
    points: [
      "Live Monitoring",
      "Remote Diagnostics",
      "Performance Optimization",
      "Scheduled Upgrades",
    ],
    details:
      "We provide post-deployment support, upgrades, and monitoring to keep systems running at peak performance.",
  },
];

const WorkingModel = () => {
  const [current, setCurrent] = useState(0);
  const next = () => setCurrent((prev) => (prev + 1) % workingModels.length);
  const prev = () =>
    setCurrent((prev) => (prev === 0 ? workingModels.length - 1 : prev - 1));

  return (
    <section className="relative w-full overflow-hidden py-20 bg-black">
      <div className="absolute inset-0 z-0">
        <img
          src={workingModels[current].img}
          alt="Background"
          className="w-full h-full object-cover opacity-20"
        />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Stepper Progress */}
        <div className="flex items-center justify-center mb-8 space-x-2">
          {workingModels.map((_, i) => (
            <div
              key={i}
              className={`w-8 h-1 rounded-full transition-all duration-300 ${
                i <= current ? "bg-blue-600" : "bg-gray-700"
              }`}
            />
          ))}
        </div>

        {/* Main Content Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={workingModels[current].title}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.6 }}
            className="bg-white/20 backdrop-blur-lg border border-white/10 rounded-3xl shadow-2xl p-10 md:p-14 text-white relative"
          >
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-blue-300">
              {current + 1 < 10 ? `0${current + 1}` : current + 1}.{" "}
              {workingModels[current].title}
            </h2>

            <p className="text-lg mt-4 italic text-blue-100 border-l-4 border-blue-400 pl-4">
              {workingModels[current].description}
            </p>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
              {workingModels[current].points.map((point, i) => (
                <li
                  key={i}
                  className="bg-white/10 border border-blue-400 text-sm rounded-xl px-4 py-3 flex items-center space-x-3 shadow-sm backdrop-blur hover:bg-white/20 transition"
                >
                  <span className="w-2.5 h-2.5 bg-blue-500 rounded-full shrink-0"></span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm text-blue-200 leading-relaxed">
              {workingModels[current].details}
            </p>

            {/* Arrows */}
            <div className="absolute top-6 right-6 flex space-x-2">
              <button
                onClick={prev}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full border border-white/20 transition"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={next}
                className="bg-white/10 hover:bg-white/20 p-2 rounded-full border border-white/20 transition"
              >
                <ChevronRight size={18} />
              </button>
            </div>
            <div className="mt-8 border-t border-white/20 pt-6 text-center">
              <h4 className="text-xl md:text-2xl font-semibold text-blue-300 mb-2">
                Ready to Start Your Automation Journey?
              </h4>
              <p className="text-sm text-blue-100 mb-4">
                From planning to optimization, we’re with you at every step.
              </p>
              <Link
                href="/contact"
                className="inline-block px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-700 transition text-white font-medium shadow-lg"
              >
                Contact Us Now
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots for mobile */}
      <div className="flex justify-center mt-6 md:hidden z-10 relative">
        {workingModels.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 mx-1 rounded-full transition ${
              index === current ? "bg-blue-500 scale-110" : "bg-gray-600"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default WorkingModel;
