"use client";

import React, { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import ButtonLink from "@/app/_components/ui/button";
import SlickSliderWrapper from "./SlickSliderWrapper";
import type Slider from "react-slick";

const HeroSection: React.FC = () => {
  const sliderRef = useRef<Slider | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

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

  const settings = {
    dots: false,
    infinite: true,
    speed: 1200,
    autoplay: true,
    autoplaySpeed: 5000,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    arrows: false,
    beforeChange: (_: number, next: number) => setCurrentSlide(next), // 👈 track slide change
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.12 },
    },
  };

  const wordVariant = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="relative w-full ">
      <div className=" mx-2 md:mx-20 my-8 rounded-3xl overflow-hidden relative">
        <SlickSliderWrapper ref={sliderRef} {...settings}>
          {slides.map((slide, index) => {
            const words = slide.title.split(" ");
            const isActive = currentSlide === index;

            return (
              <div
                key={index}
                className="relative h-[90dvh] w-full flex items-center justify-center"
              >
                <Image
                  src={slide.image}
                  alt={slide.title}
                  fill
                  sizes="100vw"
                  className="object-cover w-full h-full"
                  priority={index === 0}
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-0" />

                {/* Animated content */}
                <div className="absolute bottom-24 left-16 z-10 max-w-2xl flex flex-col items-start">
                  <div className="w-1.5 h-24 bg-primaryBlue rounded-full mb-6" />

                  {/* Re-trigger animation each time slide changes */}
                  <motion.h1
                    key={isActive ? `title-${index}` : `title-inactive-${index}`}
                    variants={containerVariants}
                    initial="hidden"
                    animate={isActive ? "show" : "hidden"}
                    className="flex flex-wrap text-white text-3xl md:text-5xl font-extrabold leading-tight mb-4 drop-shadow-lg"
                  >
                    {words.map((word, i) => (
                      <motion.span
                        key={i}
                        variants={wordVariant}
                        className="mr-2"
                      >
                        {word}
                      </motion.span>
                    ))}
                  </motion.h1>

                  <motion.p
                    key={isActive ? `desc-${index}` : `desc-inactive-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isActive
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 20 }
                    }
                    transition={{ delay: 0.9, duration: 0.8 }}
                    className="text-gray-200 text-lg md:text-xl mb-8 leading-relaxed"
                  >
                    {slide.description}
                  </motion.p>

                  <motion.div
                    key={isActive ? `btn-${index}` : `btn-inactive-${index}`}
                    initial={{ opacity: 0, y: 20 }}
                    animate={
                      isActive
                        ? { opacity: 1, y: 0 }
                        : { opacity: 0, y: 20 }
                    }
                    transition={{ delay: 1.2, duration: 0.6 }}
                  >
                    <ButtonLink
                      label="Explore More"
                      link={slide.link}
                      variant="solid"
                      className="bg-primaryBlue hover:bg-secondaryBlue text-white px-6 py-3 rounded-full text-lg shadow-lg hover:shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all"
                    />
                  </motion.div>
                </div>

                {/* Navigation Arrows */}
                <div className="absolute bottom-10 right-14 flex gap-4 z-10">
                  <button
                    onClick={() => sliderRef.current?.slickPrev()}
                    className="bg-white/10 backdrop-blur-md border border-white/30 hover:bg-white/20 p-3 rounded-full transition-all hover:scale-110"
                    aria-label="Previous Slide"
                  >
                    <ChevronLeft className="text-white w-6 h-6" />
                  </button>
                  <button
                    onClick={() => sliderRef.current?.slickNext()}
                    className="bg-white text-primaryBlue p-3 rounded-full shadow-md hover:bg-secondaryBlue hover:scale-110 transition-all"
                    aria-label="Next Slide"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </div>
              </div>
            );
          })}
        </SlickSliderWrapper>
      </div>
    </section>
  );
};

export default HeroSection;
