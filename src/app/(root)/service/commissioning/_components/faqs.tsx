"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does a typical commissioning take?",
    answer:
      "Depending on the project size, commissioning typically takes 1-4 weeks, including system setup, testing, and client training.",
  },
  {
    question: "Do you provide on-site support during commissioning?",
    answer:
      "Yes, our expert engineers provide full on-site support to ensure smooth installation and integration of all automation systems.",
  },
  {
    question: "Can you handle PLC and SCADA systems from different manufacturers?",
    answer:
      "Absolutely. Our team has experience with a wide range of PLC and SCADA systems, including Siemens, Allen-Bradley, Schneider, and others.",
  },
  {
    question: "Do you provide training for my staff?",
    answer:
      "Yes, we provide comprehensive training for your staff to operate and maintain the automated systems efficiently after commissioning.",
  },
  {
    question: "What industries do you serve?",
    answer:
      "We serve sugar mills, textile mills, flour mills, food processing units, and other industrial automation sectors.",
  },
];

const CommissioningFAQ: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h2 className="text-3xl sm:text-4xl font-extrabold text-center mb-12">
          Frequently Asked Questions
        </h2>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md overflow-hidden"
            >
              <button
                className="w-full flex justify-between items-center p-5 text-left text-gray-800 font-medium focus:outline-none"
                onClick={() => toggle(index)}
              >
                {faq.question}
                <ChevronDown
                  className={`w-5 h-5 transition-transform duration-300 ${
                    activeIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <AnimatePresence initial={false}>
                {activeIndex === index && (
                  <motion.div
                    key="content"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="px-5 pb-5 text-gray-600 text-sm"
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommissioningFAQ;
