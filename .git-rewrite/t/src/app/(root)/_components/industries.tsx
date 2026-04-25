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
          <h2 className="sectionHeading font-bold text-primaryDark">INDUSTRIES WE SERVE</h2>
          <p className="mt-4 text-primaryDark max-w-2xl mx-auto">
            We provide industrial automation and engineering solutions across multiple industries.
          </p>
        </div>

        {/* Tag Cloud */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {industries.map((industry, index) => (
            <motion.div
              key={index}
              className="flex group items-center gap-3 px-4 py-4 paragraph rounded-full bg-blue-50 hover:bg-primaryBlue hover:text-white text-primaryDark text-sm font-medium shadow-sm transition-all cursor-pointer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.03 }}
            >
              <FontAwesomeIcon icon={industry.icon} className="text-primaryDark group-hover:text-white" />
              <p>{industry.name}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default Industries;
