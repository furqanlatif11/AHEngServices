"use client";

import React, { useState, useEffect } from "react";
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
const MinimalArrowButton = ({ href }: { href: string }) => {
  return (
    <Link href={href} aria-label="Know more about A.H. Engineering">
      <motion.div
        whileHover={{ scale: 1.1, rotate: 3 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center justify-center w-14 h-14 rounded-full border border-gray-400 hover:bg-primaryBlue transition-all duration-300 group"
      >
        <ArrowUpRight className="w-6 h-6 stroke-1 text-white e group-hover:text-white transition-all duration-300" />
      </motion.div>
    </Link>
  );
};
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

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () =>
    setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  // Auto-slide every 6s
  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative w-full overflow-hidden mt-16">
      <div
        className="
          mx-2 md:mx-20 my-8 rounded-3xl overflow-hidden relative
          h-[65dvh] sm:h-[75dvh] md:h-[85dvh] lg:h-[90dvh]
        "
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
                    <div className="w-1 h-16 sm:w-1.5 sm:h-24 bg-primaryBlue rounded-full mb-5 sm:mb-6" />

                    {/* Animated title */}
                    <motion.h1
                      key={`title-${index}`}
                      variants={textContainer}
                      initial="hidden"
                      animate="show"
                      className="flex flex-wrap text-white text-2xl sm:text-3xl md:text-5xl font-extrabold leading-tight mb-3 sm:mb-4 drop-shadow-lg"
                    >
                      {slide.title.split(" ").map((word, i) => (
                        <motion.span
                          key={i}
                          variants={wordAnim}
                          className="mr-2"
                        >
                          {word}
                        </motion.span>
                      ))}
                    </motion.h1>

                    {/* Description */}
                    <motion.p
                      key={`desc-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.8, duration: 0.8 }}
                      className="text-gray-200 text-sm sm:text-base md:text-lg mb-6 sm:mb-8 leading-relaxed"
                    >
                      {slide.description}
                    </motion.p>

                    {/* Button */}
                    <motion.div
                      key={`btn-${index}`}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 1.1, duration: 0.6 }}
                    >
                      {/* <ButtonLink
                        label="Explore More"
                        link={slide.link}
                        variant="solid"
                        className="bg-primaryBlue hover:bg-secondaryBlue text-white px-5 py-2.5 sm:px-6 sm:py-3 rounded-full text-base sm:text-lg shadow-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all"
                      /> */}
                      <MinimalArrowButton href={slide.link} />
                    </motion.div>
                  </div>
                </motion.div>
              )
          )}
        </AnimatePresence>

        {/* Navigation Arrows */}
        <div className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 md:right-14 flex gap-3 sm:gap-4 z-20">
          <button
            onClick={prevSlide}
            className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 p-2 sm:p-3 rounded-full transition-all hover:scale-110"
            aria-label="Previous Slide"
          >
            <ChevronLeft className="text-white w-5 h-5 sm:w-6 sm:h-6" />
          </button>
          <button
            onClick={nextSlide}
            className="bg-white text-primaryBlue p-2 sm:p-3 rounded-full shadow-md hover:bg-secondaryBlue hover:scale-110 transition-all"
            aria-label="Next Slide"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6" />
          </button>
        </div>
      </div>
    </section>
  );
}
