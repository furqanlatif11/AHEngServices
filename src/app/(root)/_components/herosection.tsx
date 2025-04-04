"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

const HeroSection: React.FC = () => {
  const sliderRef = useRef<Slider | null>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    pauseOnHover: true,
    fade: false,
    arrows: false, // Disable default arrows
  };

  const slides = [
    {
      image: "/assets/images/1004589.webp",
      title: "An Industrial Automation & Commissioning Company.",
      description:
        "We offer industrial automation solutions through PLC & Field automation.",
    },
    {
      image: "/assets/images/905357.webp",
      title: "Innovative Automation Solutions.",
      description:
        "Providing cutting-edge technology for industrial automation.",
    },
    {
      image: "/assets/images/225911.webp",
      title: "Expertise in Field Automation.",
      description:
        "Delivering reliable and efficient field automation services.",
    },
    {
      image: "/assets/images/1315612.webp",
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
            className="relative  h-[75vh]   flex flex-col justify-center items-center text-center"
          >
            <Image
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className=" object-cover w-full h-full"
              width={500}
              height={500}
            />
            <div className=" absolute inset-0 bg-black bg-opacity-50 z-0"></div>
            <div className="customWidth absolute inset-0 flex flex-col justify-center items-start z-10 px-4 text-start">
              <h1 className="text-white  text-3xl md:text-5xl font-bold mb-2">
                {slide.title}
              </h1>
              <p className="text-white text-base md:text-lg max-w-2xl">
                {slide.description}
              </p>
              <div className="flex justify-start mt-6">
              <button
                className="font-sans flex justify-center gap-2 items-center mx-auto shadow-xl text-base text-gray-50 bg-primaryBlue backdrop-blur-md lg:font-semibold isolation-auto border-gray-50 before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FFFFFF] hover:text-black before:-z-10 before:aspect-square before:hover:scale-200 before:hover:duration-500 relative z-10 px-4 py-2 overflow-hidden border-2 rounded-full group"
                type="submit"
              >
                Explore More
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 16 19"
                  className="w-8 h-8 justify-end bg-gray-50 group-hover:rotate-90 group-hover:bg-gray-50 text-gray-50 ease-linear duration-300 rounded-full border border-gray-700 group-hover:border-gray-700 p-2 rotate-45"
                >
                  <path
                    className="fill-gray-800 group-hover:fill-gray-800"
                    d="M7 18C7 18.5523 7.44772 19 8 19C8.55228 19 9 18.5523 9 18H7ZM8.70711 0.292893C8.31658 -0.0976311 7.68342 -0.0976311 7.29289 0.292893L0.928932 6.65685C0.538408 7.04738 0.538408 7.68054 0.928932 8.07107C1.31946 8.46159 1.95262 8.46159 2.34315 8.07107L8 2.41421L13.6569 8.07107C14.0474 8.46159 14.6805 8.46159 15.0711 8.07107C15.4616 7.68054 15.4616 7.04738 15.0711 6.65685L8.70711 0.292893ZM9 18L9 1H7L7 18H9Z"
                  ></path>
                </svg>
              </button>
              </div>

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
