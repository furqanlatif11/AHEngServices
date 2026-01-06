"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";

const slides = [
  {
    image: "/assets/images/1004589.webp",
    title: "Seamless Industrial Installation Solutions",
    description:
      "Delivering turnkey automation setups with precision, safety, and minimal downtime — engineered for performance.",
    link: "/service/installation",
  },
  {
    image: "/assets/images/plcHeaderHeroImage.webp",
    title: "Smart PLC Programming for the Future",
    description:
      "Custom logic, intelligent control, and robust automation powered by Siemens, Allen-Bradley, and Mitsubishi systems.",
    link: "/service/plc-programming",
  },
  {
    image: "/assets/images/commisioningNewImage.webp",
    title: "Reliable System Commissioning You Can Trust",
    description:
      "From validation to FAT/SAT — we bring your automation systems to life with seamless precision.",
    link: "/service/commissioning",
  },
];

// Glass Button with arrow
const GlassButtonWithArrow = ({ href }: { href: string }) => (
  <Link href={href} aria-label="Explore More">
    <motion.div
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.95 }}
      className="
        flex items-center justify-between
        bg-white/20 backdrop-blur-md border border-white/30
        text-white px-5 sm:px-4 py-1 sm:py-2 rounded-full
        shadow-md hover:bg-white/30 hover:shadow-lg
        transition-all duration-300 max-w-max
      "
    >
      <span className="mr-3 font-medium text-sm sm:text-base">Explore More</span>
      <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primaryBlue transition-all duration-300 group-hover:bg-secondaryBlue">
        <ArrowUpRight className="w-6 h-6 stroke-2 text-white" />
      </div>
    </motion.div>
  </Link>
);

// Animation variants
const textContainer = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.12 } },
};

const wordAnim = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const nextSlide = () =>
    setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  // Autoplay with pause on hover
  useEffect(() => {
    if (!isHovered) {
      timeoutRef.current = setTimeout(nextSlide, 6000);
    }
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [current, isHovered]);

  return (
    <section className="relative w-full overflow-hidden mt-16">
      <div
        className="
          mx-2 md:mx-20 my-8 rounded-3xl overflow-hidden relative
          h-[65dvh] sm:h-[75dvh] md:h-[70dvh] lg:h-[75dvh]
        "
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <AnimatePresence mode="wait">
          {slides.map(
            (slide, index) =>
              index === current && (
                <motion.div
                  key={index}
                  className="absolute inset-0"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.1, ease: "easeInOut" }}
                >
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="100vw"
                    priority={index === 0}
                    loading={index === 0 ? "eager" : "lazy"}
                    placeholder="blur"
                    blurDataURL="/assets/images/placeholder.webp"
                    className="object-cover w-full h-full"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

                  {/* Text */}
                  <div className="absolute bottom-16 sm:bottom-20 md:bottom-24 left-6 sm:left-10 md:left-16 z-10 max-w-2xl flex flex-col items-start">
                    <motion.h1
                      key={`title-${index}`}
                      variants={textContainer}
                      initial="hidden"
                      animate="show"
                      className="flex flex-wrap text-white text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight mb-3 sm:mb-4 drop-shadow-lg"
                    >
                      {slide.title.split(" ").map((word, i) => (
                        <motion.span key={i} variants={wordAnim} className="mr-2">
                          {word}
                        </motion.span>
                      ))}
                    </motion.h1>

                    <motion.p
                      key={`desc-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.8 }}
                      className="text-gray-200 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed"
                    >
                      {slide.description}
                    </motion.p>

                    <motion.div
                      key={`btn-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1, duration: 0.6 }}
                    >
                      <GlassButtonWithArrow href={slide.link} />
                    </motion.div>
                  </div>
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 md:right-14 flex gap-3 sm:gap-4 z-20">
          <motion.button
            onClick={prevSlide}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              p-2 sm:p-3 rounded-full
              bg-white/20 backdrop-blur-md border border-white/30
              text-white shadow-md transition-all duration-300
              hover:bg-white/30 hover:shadow-lg
            "
            aria-label="Previous Slide"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
          <motion.button
            onClick={nextSlide}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="
              p-2 sm:p-3 rounded-full
              bg-white/20 backdrop-blur-md border border-white/30
              text-white shadow-md transition-all duration-300
              hover:bg-white/30 hover:shadow-lg
            "
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </motion.button>
        </div>
      </div>
    </section>
  );
}
