"use client";

import React from "react";
import { motion } from "framer-motion";

// Define the structure of a commissioning step
interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

// Define commissioning steps
const commissioningSteps: ProcessStep[] = [
  {
    id: 1,
    title: "Pre-Commissioning Assessment",
    description:
      "We conduct a detailed site inspection to evaluate equipment readiness, documentation, and installation accuracy.",
  },
  {
    id: 2,
    title: "System Integration & Configuration",
    description:
      "We integrate PLCs, SCADA, IoT devices, and automation components to ensure seamless operation.",
  },
  {
    id: 3,
    title: "Functional & Safety Testing",
    description:
      "We run extensive tests, simulate real-world scenarios, and validate system reliability under different load conditions.",
  },
  {
    id: 4,
    title: "Operator Training & Handover",
    description:
      "We provide on-site training for your team, ensuring they understand how to operate and maintain the system.",
  },
  {
    id: 5,
    title: "Ongoing Support & Optimization",
    description:
      "After commissioning, we offer continuous monitoring, troubleshooting, and performance improvements.",
  },
];

const CommissioningProcess: React.FC = () => {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold text-primaryDark mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Our Commissioning Process
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {commissioningSteps.map((step, index) => (
            <motion.div
              key={step.id}
              className="bg-white rounded-lg shadow-lg p-6 flex flex-col items-center text-center space-y-4"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <h3 className="text-xl font-semibold text-primaryDark">{step.title}</h3>
              <p className="text-primaryDark">{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommissioningProcess;
