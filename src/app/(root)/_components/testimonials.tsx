"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star, Building2, Award } from "lucide-react";

// ==================== CONSTANTS ====================
const TESTIMONIALS = [
  {
    id: 1,
    name: "Engr. Adeel Hassan",
    role: "Plant Manager",
    company: "Sunrise Textile Mills",
    industry: "Textile Manufacturing",
    review:
      "A. H. Engineering Services delivered an outstanding automation solution that increased our efficiency by 30%. Their professionalism and technical expertise are unmatched.",
    rating: 5,
    projectType: "Complete Automation",
    image: "/api/placeholder/80/80",
  },
  {
    id: 2,
    name: "Zubair Ahmed",
    role: "Maintenance Head",
    company: "Zeenat Sugar Industries",
    industry: "Sugar Processing",
    review:
      "Their on-site PLC troubleshooting and SCADA integration was a game changer. We now experience minimum downtime and quicker diagnostics. Highly recommended!",
    rating: 5,
    projectType: "SCADA Integration",
    image: "/api/placeholder/80/80",
  },
  {
    id: 3,
    name: "Maria Bashir",
    role: "Procurement Lead",
    company: "National Foods Ltd.",
    industry: "Food & Beverage",
    review:
      "Reliable and quick service! AH Engineering's team sourced and installed top-notch instrumentation within our deadline. Their post-installation support is truly impressive.",
    rating: 5,
    projectType: "Instrumentation Supply",
    image: "/api/placeholder/80/80",
  },
];

const STATS = [
  { label: "Success Rate", value: "98%", icon: Award },
  { label: "Projects", value: "200+", icon: Building2 },
  { label: "Client Rating", value: "4.9/5", icon: Star },
];

// ==================== TYPES ====================
interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  industry: string;
  review: string;
  rating: number;
  projectType: string;
  image: string;
}

// ==================== MAIN COMPONENT ====================
export default function Testimonial() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const currentTestimonial = TESTIMONIALS[currentIndex];

  // Auto-play
  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, 7000);
    return () => clearInterval(interval);
  }, [currentIndex]);

  const handleNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setCurrentIndex(
      (prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length
    );
  };

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-gradient-to-b from-gray-50 to-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03]">
        <div className="absolute inset-0" style={{
          backgroundImage: `repeating-linear-gradient(0deg, #000 0px, #000 1px, transparent 1px, transparent 40px),
                           repeating-linear-gradient(90deg, #000 0px, #000 1px, transparent 1px, transparent 40px)`,
        }} />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-16"
        >
        

          {/* Title */}
          <h2 className="sectionHeading font-light text-primaryBlue mb-4">
            Reviews from{" "}
            <span className="font-normal text-gray-700">Industry Leaders</span>
          </h2>

          {/* Divider */}
          <div className="h-px w-16 bg-gray-300 mx-auto mb-4" />

          {/* Description */}
          <p className="text-gray-500 text-sm sm:text-base max-w-2xl mx-auto">
            Real feedback from real clients across Pakistan&quot;s industrial sector
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {/* Testimonial Card - Takes 2 columns */}
          <div className="lg:col-span-2">
            <div className="relative bg-white rounded-2xl border border-primaryBlue p-8 sm:p-10 md:p-12 min-h-[400px] sm:min-h-[450px] flex flex-col">
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 text-primaryBlue">
                <Quote size={48} strokeWidth={1.5} />
              </div>

              {/* Counter */}
              <div className="absolute top-6 left-6 flex items-center gap-2">
                
                <div className="flex gap-1">
                  {TESTIMONIALS.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setDirection(idx > currentIndex ? 1 : -1);
                        setCurrentIndex(idx);
                      }}
                      className={`h-1 rounded-full transition-all duration-300 ${
                        idx === currentIndex
                          ? "w-6 bg-primaryBlue"
                          : "w-1 bg-gray-300 hover:bg-gray-400"
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Animated Content */}
              <div className="flex-1 flex flex-col justify-center mt-12">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={currentTestimonial.id}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{
                      x: { type: "spring", stiffness: 300, damping: 30 },
                      opacity: { duration: 0.2 },
                    }}
                  >
                    {/* Rating Stars */}
                    <div className="flex gap-1 mb-6">
                      {[...Array(currentTestimonial.rating)].map((_, i) => (
                        <Star
                          key={i}
                          size={18}
                          className="fill-yellow-400 text-yellow-400"
                        />
                      ))}
                    </div>

                    {/* Review Text */}
                    <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed mb-8 font-light">
                      &quot;{currentTestimonial.review}&quot;
                    </p>

                    {/* Client Info */}
                    <div className="flex items-start gap-4">
                      <div className="w-14 h-14 sm:w-16 sm:h-16 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-xl sm:text-2xl font-medium text-gray-600">
                          {currentTestimonial.name.charAt(0)}
                        </span>
                      </div>
                      <div>
                        <h4 className="text-base sm:text-lg font-medium text-gray-900">
                          {currentTestimonial.name}
                        </h4>
                        <p className="text-sm text-gray-600">
                          {currentTestimonial.role}
                        </p>
                        <p className="text-sm text-gray-500">
                          {currentTestimonial.company}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                            {currentTestimonial.industry}
                          </span>
                          <span className="text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded">
                            {currentTestimonial.projectType}
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Navigation Buttons */}
              <div className="flex justify-end gap-2 mt-6">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-gray-50 flex items-center justify-center transition-all duration-200"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft size={20} className="text-gray-600" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-full border border-gray-300 hover:border-gray-400 hover:bg-gray-50 flex items-center justify-center transition-all duration-200"
                  aria-label="Next testimonial"
                >
                  <ChevronRight size={20} className="text-gray-600" />
                </button>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Stats Cards */}
            {STATS.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-2xl border border-gray-200 p-6 hover:border-gray-300 transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-3">
                 <div className="bg-primaryBlue/10 p-3 rounded-xl flex-shrink-0">
                    <stat.icon size={24} className="text-primaryBlue" strokeWidth={1.5} />
                  </div>
                  <span className="text-2xl sm:text-3xl font-light text-gray-900">
                    {stat.value}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{stat.label}</p>
              </motion.div>
            ))}

           
          </div>
        </div>

      
      </div>
    </section>
  );
}