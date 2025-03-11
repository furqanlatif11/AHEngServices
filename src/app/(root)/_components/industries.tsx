"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faIndustry,
  faFlask,
  faUtensils,
  faTshirt,
  faBolt,
  faGasPump,
  faHotel,
  faCar,
  faCogs,
  faTools,
} from "@fortawesome/free-solid-svg-icons";
import { motion } from "framer-motion";

const industries = [
  { name: "Sugar Industry", icon: faIndustry },
  { name: "Chemicals Industry", icon: faFlask },
  { name: "Food & Beverages Industry", icon: faUtensils },
  { name: "Tanneries Industry", icon: faTshirt },
  { name: "Paper Industry", icon: faIndustry },
  { name: "Fertilizers Industry", icon: faFlask },
  { name: "Textile Industry", icon: faTshirt },
  { name: "Power Industry", icon: faBolt },
  { name: "Oil & Gas Industry", icon: faGasPump },
  { name: "Refineries Industry", icon: faIndustry },
  { name: "Hotels", icon: faHotel },
  { name: "Petro-Chemicals Industry", icon: faFlask },
  { name: "Automobiles Industry", icon: faCar },
  { name: "Glass Industry", icon: faIndustry },
  { name: "Construction Industry", icon: faTools },
  { name: "HVAC", icon: faCogs },
  { name: "Steel Mills", icon: faIndustry },
  { name: "Pharmaceuticals Industry", icon: faFlask },
  { name: "Cement Industry", icon: faIndustry },
  { name: "Sports Industry", icon: faUtensils },
  { name: "Surgical Industry", icon: faFlask },
  { name: "Print Industries", icon: faIndustry },
];

const Industries: React.FC = () => {
  return (
    <motion.section
      className="py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container customWidth mx-auto px-6 lg:px-0">
        {/* Header Section */}
        <div className="text-center">
          <h2 className="sectionHeading font-bold text-gray-800">Industries We Serve</h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We provide industrial automation and engineering solutions across multiple industries.
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-8 pt-12">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              className="bg-white shadow-lg rounded-lg p-6 flex flex-col items-center transition-transform transform hover:scale-105 hover:shadow-xl"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <FontAwesomeIcon icon={industry.icon} size="2x" className="text-blue-600 mb-4" />
              <h3 className="text-lg font-semibold text-gray-800 text-center">{industry.name}</h3>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Industries;
