"use client";
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export interface FAQItem {
  question: string;
  answer: string;
}

interface FAQProps {
  data: FAQItem[];
}

const Faq: React.FC<FAQProps> = ({ data }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="customWidth mx-auto py-20 px-4 sm:px-6 lg:px-8">
       <h2 className="sectionHeading font-light text-primaryBlue mb-8 text-center ">
            FREQUENTLY ASKED{" "}
            <span className="font-normal text-gray-700">QUESTIONS</span>
          </h2>

      <div className="space-y-4">
        {data.map((item, index) => {
          const isActive = activeIndex === index;

          return (
            <motion.div
              key={index}
              className={`rounded-xl border transition-all duration-300 ${
                isActive
                  ? "border-primaryBlue bg-blue-50 shadow-md"
                  : "border-gray-200 bg-white hover:border-primaryBlue hover:bg-blue-50/20"
              }`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="text-base md:text-lg font-medium text-primaryDark">
                  {item.question}
                </span>
                <motion.div
                  animate={{ rotate: isActive ? 180 : 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <ChevronDown className="text-primaryBlue" />
                </motion.div>
              </button>

              <AnimatePresence>
                {isActive && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 pb-5 pt-0 text-primaryDark overflow-hidden"
                  >
                    <p className="text-sm md:text-base">{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Faq;
