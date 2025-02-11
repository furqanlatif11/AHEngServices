"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react";

const HeroSection: React.FC = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    fade: true,
    arrows: false, // Disable default arrows
  };

  const slides = [
    {
      image: "/assets/images/1004589.jpg",
      title: "An Industrial Automation & Commissioning Company.",
      description:
        "We offer industrial automation solutions through PLC & Field automation.",
    },
    {
      image: "/assets/images/905357.jpg",
      title: "Innovative Automation Solutions.",
      description:
        "Providing cutting-edge technology for industrial automation.",
    },
    {
      image: "/assets/images/225911.jpg",
      title: "Expertise in Field Automation.",
      description:
        "Delivering reliable and efficient field automation services.",
    },
    {
      image: "/assets/images/1315612.jpg",
      title: "Your Partner in Industrial Automation.",
      description: "Committed to excellence in automation and commissioning.",
    },
  ];

  return (
    <section className="relative w-full">
      <Slider ref={sliderRef} {...settings}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative h-[75vh] flex flex-col justify-center items-center text-center"
          >
            <img
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className="object-cover w-full h-full border"
            />
            <div className=" absolute inset-0 bg-black bg-opacity-50 z-0"></div>
            <div className="customWidth absolute inset-0 flex flex-col justify-center items-start z-10 px-4">
              <h1 className="text-white  text-3xl md:text-5xl font-bold mb-2">
                {slide.title}
              </h1>
              <p className="text-white text-base md:text-lg max-w-2xl">
                {slide.description}
              </p>

              {/* Custom Navigation Arrows */}
              <div className="flex items-center gap-4 mt-8">
                <button
                  onClick={() => sliderRef.current?.slickPrev()}
                  className="bg-transparent  p-3 border border-primaryRed hover:bg-hoverRed group rounded-full  transition-all"
                >
                  <ChevronLeft className="text-primaryRed w-6 h-6 group-hover:text-white transition-colors" />
                </button>
                <button
                  onClick={() => sliderRef.current?.slickNext()}
                  className="bg-primaryRed bg-opacity-100 p-3 rounded-full hover:bg-hoverRed transition-all"
                >
                  <ChevronRight className="text-white w-6 h-6" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default HeroSection;
