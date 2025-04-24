// components/Faq.tsx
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
    <div className="customWidth mx-auto p-6">
        <h2 className="sectionHeading text-center">FAQ&rsquo;s</h2>
      {data.map((item, index) => (
        <div
          key={index}
          className="border-b border-gray-200 py-4 transition-all duration-300"
        >
          <button
            onClick={() => toggle(index)}
            className="w-full flex justify-between items-center text-left font-medium text-lg text-gray-800 hover:text-primaryBlue"
          >
            <span>{item.question}</span>
            <motion.div
              animate={{ rotate: activeIndex === index ? 180 : 0 }}
              transition={{ duration: 0.3 }}
            >
              <ChevronDown />
            </motion.div>
          </button>

          <AnimatePresence>
            {activeIndex === index && (
              <motion.div
                key="content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.4 }}
                className="overflow-hidden text-gray-600 mt-2"
              >
                <p className="px-1">{item.answer}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
};

export default Faq;
