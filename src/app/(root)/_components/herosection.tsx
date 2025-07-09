"use client";

import React, { useRef } from "react";
import dynamic from "next/dynamic";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import ButtonLink from "@/app/_components/ui/button";
import SlickSliderWrapper from "./SlickSliderWrapper";
// Dynamically import react-slick (client-side only)
const Slider = dynamic(() => import("react-slick"), { ssr: false });

const HeroSection: React.FC = () => {
  // Ref for controlling the slider
  const sliderRef = useRef<any>(null);

  const slides = [
    {
      image: "/assets/images/1004589.webp",
      title: "Seamless Industrial Installation Solutions",
      description:
        "End-to-end industrial automation installation with minimal downtime and strict safety compliance.",
      link: "/service/installation",
    },
    {
      image: "/assets/images/905357.webp",
      title: "Customized PLC Programming for Automation",
      description:
        "Expert PLC development with Siemens, Allen-Bradley, Mitsubishi, and more.",
      link: "/service/plc-programming",
    },
    {
      image: "/assets/images/225911.webp",
      title: "Efficient & Reliable System Commissioning",
      description:
        "Full commissioning with validation, FAT/SAT, and operational excellence.",
      link: "/service/commissioning",
    },
    {
      image: "/assets/images/1315612.webp",
      title: "Industrial Automation Products",
      description:
        "We offer PLCs, HMIs, VFDs, sensors, SCADA, and accessories from top global brands.",
      link: "/service/products",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 1200,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    arrows: false,
  };

  return (
    <section className="relative w-full h-[90dvh] overflow-hidden">
      <SlickSliderWrapper  ref={sliderRef} settings={settings}>
        {slides.map((slide, index) => (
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

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/50 z-0" />

            {/* Content */}
            <div className="customWidth absolute inset-0 flex flex-col justify-center items-center text-center z-10 px-4">
              <h1 className="text-white text-3xl md:text-5xl font-bold mb-4 max-w-4xl">
                {slide.title}
              </h1>
              <p className="text-white text-lg max-w-3xl mb-6">
                {slide.description}
              </p>
              <ButtonLink
                label="Explore More"
                link={slide.link}
                variant="solid"
              />

              {/* Navigation */}
              <div className="flex gap-4 mt-8">
                <button
                  onClick={() => sliderRef.current?.slickPrev()}
                  className="bg-transparent border border-white hover:bg-white/10 p-3 rounded-full group transition"
                  aria-label="Previous Slide"
                >
                  <ChevronLeft className="text-white w-6 h-6 group-hover:text-primaryBlue transition" />
                </button>
                <button
                  onClick={() => sliderRef.current?.slickNext()}
                  className="bg-white p-3 rounded-full hover:bg-secondaryBlue transition"
                  aria-label="Next Slide"
                >
                  <ChevronRight className="text-primaryBlue w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </SlickSliderWrapper>
    </section>
  );
};

export default HeroSection;
