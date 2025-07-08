'use client';

import React from 'react';
import { motion } from 'framer-motion';

const industries = [
  { id: 1, title: "Manufacturing" },
  { id: 2, title: "Process Automation" },
  { id: 3, title: "Oil & Gas" },
  { id: 4, title: "Power & Energy" },
  { id: 5, title: "Smart Manufacturing" },
  { id: 6, title: "Automotive" },
  { id: 7, title: "Construction" },
  { id: 8, title: "Agriculture" },
  { id: 9, title: "Pharmaceuticals" },
  { id: 10, title: "Telecommunications" },
  { id: 11, title: "Retail" },
  { id: 12, title: "Food & Beverage" },
  { id: 13, title: "Healthcare" },
  { id: 14, title: "Logistics" },
  { id: 15, title: "Mining" },
  { id: 16, title: "Aerospace" },
  { id: 17, title: "Textiles" },
  { id: 18, title: "Electronics" },
  { id: 19, title: "Metals" },
  { id: 20, title: "Marine" },
];

const IndustriesWeServe: React.FC = () => {
  const firstColumnIndustries = industries.slice(0, 10);
  const secondColumnIndustries = industries.slice(10);

  return (
    <section className="py-16 bg-gray-100 mt-20">
      <div className="customWidth mx-auto px-4 md:px-0">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Left Side - Image */}
          <div className="relative h-[400px] md:h-auto">
            <img
              src="/assets/images/Maintenance.png"
              alt="Industries We Serve"
              className="w-full h-full object-cover rounded-lg shadow-lg"
            />
          </div>

          {/* Right Side - Industry List */}
          <div className="space-y-8">
            <div className="text-center md:text-left">
              <h2 className="text-4xl font-bold text-primaryDark">Industries We Serve</h2>
              <p className="text-lg text-primaryDark mt-4">
                We provide automation solutions to a diverse range of industries. Explore the sectors we serve and the innovations we bring to each.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* First Column */}
              <ul className="list-disc list-inside space-y-4">
                {firstColumnIndustries.map((industry, index) => (
                  <motion.li
                    key={industry.id}
                    className="text-primaryDark"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * index }}
                  >
                    {industry.title}
                  </motion.li>
                ))}
              </ul>

              {/* Second Column */}
              <ul className="list-disc list-inside space-y-4">
                {secondColumnIndustries.map((industry, index) => (
                  <motion.li
                    key={industry.id}
                    className="text-primaryDark"
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.1 * (index + 10) }}
                  >
                    {industry.title}
                  </motion.li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default IndustriesWeServe;
