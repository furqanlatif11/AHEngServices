"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ChevronUp, Star } from "lucide-react";

const workingModels = [
  {
    title: "Consultation & Planning",
    description:
      "Understanding client requirements, site analysis, and feasibility studies. Ensuring the best automation strategy before implementation.",
    img: "/assets/images/Planning.png",
    points: [
      "Requirement Analysis",
      "Feasibility Studies",
      "Risk Assessment",
      "Budget & Resource Allocation",
    ],
    details:
      "This phase involves understanding client needs, conducting a detailed site survey, and analyzing infrastructure. It ensures strategic alignment, regulatory compliance, and optimized resource planning.",
  },
  {
    title: "System Design & Development",
    description:
      "Creating detailed schematics, selecting control systems (PLC, SCADA, DCS), and integrating software & hardware.",
    img: "/assets/images/SystemDesign.png",
    points: [
      "PLC & HMI Programming",
      "SCADA System Integration",
      "Circuit Design & Prototyping",
      "Safety & Compliance Checks",
    ],
    details:
      "Tailored control logic, hardware-software alignment, and secure, efficient system integration are built during this stage for maximum productivity and reliability.",
  },
  {
    title: "Installation & Commissioning",
    description:
      "On-site deployment, sensor calibration, and integrating machinery with real-time control systems.",
    img: "/assets/images/Commisioning.png",
    points: [
      "Hardware Installation",
      "Field Instrument Calibration",
      "Network & Data Integration",
      "Testing & Troubleshooting",
    ],
    details:
      "Seamless on-site implementation and verification ensure the system is operational, reliable, and fine-tuned to run in a production environment.",
  },
  {
    title: "Monitoring & Maintenance",
    description:
      "Ensure long-term performance with predictive analytics, support systems, and timely upgrades.",
    img: "/assets/images/Maintenance.png",
    points: [
      "Real-time Monitoring",
      "Remote Support",
      "Predictive Maintenance",
      "Upgrades & Optimization",
    ],
    details:
      "Remote diagnostics and predictive maintenance keep systems healthy and efficient, with real-time data tracking and ongoing technical improvements.",
  },
];

const WorkingModel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextSlide = () => {
    setCurrentIndex((prev) =>
      prev === workingModels.length - 1 ? 0 : prev + 1
    );
  };

  const prevSlide = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? workingModels.length - 1 : prev - 1
    );
  };

  return (
    <section className="relative w-full py-24 bg-white overflow-hidden">
      {/* Decorative Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-white opacity-70 pointer-events-none"></div>

      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row">
        {/* Timeline Indicator */}
        <div className="hidden md:flex flex-col items-center mr-12">
          {workingModels.map((_, index) => (
            <div key={index} className="flex flex-col items-center">
              <div
                className={`w-5 h-5 border-2 rounded-full flex items-center justify-center transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-blue-600 border-blue-600 text-white"
                    : "bg-white border-gray-400 text-gray-500"
                }`}
              >
                <Star size={10} />
              </div>
              {index !== workingModels.length - 1 && (
                <div className="w-px h-16 bg-gradient-to-b from-gray-300 to-transparent"></div>
              )}
            </div>
          ))}
        </div>

        {/* Phase Card */}
        <div className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={workingModels[currentIndex].title}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -40 }}
              transition={{ duration: 0.6 }}
              className="bg-white border border-blue-100 rounded-3xl shadow-2xl p-10 space-y-6 relative"
            >
              <h3 className="text-2xl md:text-3xl font-bold text-blue-800 tracking-tight">
                <span className="text-sm text-gray-400 font-mono mr-2">
                  {currentIndex + 1 < 10
                    ? `0${currentIndex + 1}`
                    : currentIndex + 1}
                </span>
                {workingModels[currentIndex].title}
              </h3>

              <p className="text-gray-700 text-lg leading-relaxed italic border-l-4 border-blue-200 pl-4">
                {workingModels[currentIndex].description}
              </p>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {workingModels[currentIndex].points.map((point, i) => (
                  <li
                    key={i}
                    className="bg-gradient-to-r from-white to-blue-50 border border-blue-100 px-4 py-3 rounded-lg text-sm text-gray-800 flex items-center space-x-3 shadow-sm hover:shadow-md transition"
                  >
                    <span className="w-2.5 h-2.5 bg-blue-600 rounded-full"></span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <p className="text-gray-600 text-sm leading-relaxed">
                {workingModels[currentIndex].details}
              </p>

              <div className="absolute top-4 right-4 flex space-x-2">
                <button
                  onClick={prevSlide}
                  className="p-2 bg-white border border-gray-300 hover:bg-blue-600 text-gray-700 hover:text-white rounded-full transition"
                >
                  <ChevronUp size={18} />
                </button>
                <button
                  onClick={nextSlide}
                  className="p-2 bg-white border border-gray-300 hover:bg-blue-600 text-gray-700 hover:text-white rounded-full transition"
                >
                  <ChevronDown size={18} />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Step Indicators for Mobile */}
      <div className="flex md:hidden justify-center mt-8 space-x-2">
        {workingModels.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full cursor-pointer transition-all duration-300 ${
              index === currentIndex ? "bg-blue-600 scale-125" : "bg-gray-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default WorkingModel;
