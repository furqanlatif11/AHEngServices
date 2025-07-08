"use client";

import React from "react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";

interface ToolItem {
  id: number;
  name: string;
  description: string;
  image: string;
}

const commissioningTools: ToolItem[] = [
  {
    id: 1,
    name: "Multimeter",
    description: "Essential for measuring voltage, current, and resistance during commissioning.",
    image: "/assets/tools/multimeter.jpg",
  },
  {
    id: 2,
    name: "Thermal Imager",
    description: "Used for detecting heat signatures and identifying electrical faults.",
    image: "/assets/tools/thermal-imager.jpg",
  },
  {
    id: 3,
    name: "Vibration Analyzer",
    description: "Monitors and detects mechanical imbalances in industrial machines.",
    image: "/assets/tools/vibration-analyzer.jpg",
  },
  {
    id: 4,
    name: "Loop Calibrator",
    description: "Used for testing and calibrating 4-20mA current loops in automation systems.",
    image: "/assets/tools/loop-calibrator.jpg",
  },
  {
    id: 5,
    name: "Gas Analyzer",
    description: "Measures gas emissions and ensures compliance with safety standards.",
    image: "/assets/tools/gas-analyzer.jpg",
  },
  {
    id: 6,
    name: "Data Logger",
    description: "Records temperature, pressure, and other environmental factors for system validation.",
    image: "/assets/tools/data-logger.jpg",
  },
];

const CommissioningTools: React.FC = () => {
  const router = useRouter();

  return (
    <section className="py-16 ">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          className="text-4xl font-bold text-primaryDark mb-8"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Commissioning Tools & Instruments
        </motion.h2>
        <p className="text-primaryDark mb-10">
          Our commissioning process involves cutting-edge tools and instruments to ensure precision and efficiency.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {commissioningTools.map((tool, index) => (
            <motion.div
              key={tool.id}
              className="bg-gray-100 rounded-lg shadow-lg p-6 flex flex-col items-center text-center space-y-4"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <img src={tool.image} alt={tool.name} className="w-24 h-24 object-cover rounded-full" />
              <h3 className="text-xl font-semibold text-primaryDark">{tool.name}</h3>
              <p className="text-primaryDark">{tool.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Call-to-Action Button */}
        <motion.button
          onClick={() => router.push("/products/commissioning")}
          className="mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-6 rounded-lg transition duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          View Commissioning Products
        </motion.button>
      </div>
    </section>
  );
};

export default CommissioningTools;
