"use client";

import React from "react";
import { motion } from "framer-motion";

const milestones = [
  {
    figure: "25+",
    title: "Years of Experience",
    desc: "We have been delivering excellence for over two decades, ensuring top-notch solutions.",
  },
  {
    figure: '10+',
    title: "Expert Technical Team",
    desc: "Our highly skilled professionals bring innovation and expertise to every project.",
  },
  {
    figure:"1k+",
    title: "Completed Projects",
    desc: "We have successfully executed a vast number of projects, meeting and exceeding client expectations.",
  },
];

const History: React.FC = () => {
  return (
    <section className="relative bg-gradient-to-br from-white to-gray-50 py-20 px-6 overflow-hidden">
      <div className="customWidth mx-auto relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Column - Heading */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="text-center md:text-left space-y-4"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-primaryDark border-l-4 border-primaryBlue pl-4">
            Our History
          </h2>
          <p className="text-gray-600 text-lg">
            Our journey began with a vision to innovate and excel in our field.
            Over the years, we’ve grown, adapted, and achieved remarkable
            milestones. Our dedication to quality and customer satisfaction has
            been the cornerstone of our success.
          </p>
        </motion.div>

        {/* Right Column - Milestone Cards */}
        <div className="space-y-12">
          {milestones.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative bg-white border border-gray-200 rounded-lg shadow-md p-6 overflow-hidden"
            >
              {/* Giant Outlined Number */}
              <div
                style={{
                  WebkitTextStroke: "2px #2563EB",
                  color: "transparent",
                  opacity: '0.5'
                }}
                className="absolute text-[80px] md:text-[120px] font-extrabold text-primaryBlue/10 md:-top-0 top-6 right-4 z-50 leading-none pointer-events-none select-none"
              >
                {item.figure}
              </div>

              {/* Card Content */}
              <div className="relative z-10">
                <h4 className="text-xl font-semibold text-primaryBlue mb-2">
                  {item.title}
                </h4>
                <p className="text-gray-700 text-sm w-[80%]">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default History;
