'use client';

import React, { useEffect } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const HeroSection: React.FC = () => {
  useEffect(() => {
    // Optionally, you can add any initialization logic here
  }, []);

  const settings = {
    dots: true,
    infinite: true,
    speed: 1000,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    prevArrow: <></>, // Empty JSX to remove prevArrow
    nextArrow: <></>,
    fade: true,
  };

  const slides = [
    {
      image: "/assets/images/1004589.jpg",
      title: "An Industrial Automation & Commissioning Company.",
      description: "We offer industrial automation solutions through PLC & Field automation.",
    },
    {
      image: "/assets/images/905357.jpg",
      title: "Innovative Automation Solutions.",
      description: "Providing cutting-edge technology for industrial automation.",
    },
    {
      image: "/assets/images/225911.jpg",
      title: "Expertise in Field Automation.",
      description: "Delivering reliable and efficient field automation services.",
    },
    {
      image: "/assets/images/1315612.jpg",
      title: "Your Partner in Industrial Automation.",
      description: "Committed to excellence in automation and commissioning.",
    },
  ];

  return (
    <section className="relative w-full">
      <Slider {...settings}>
        {slides.map((slide, index) => (
          <div key={index} className="relative h-[75vh]">
            <img src={slide.image} alt={`Slide ${index + 1}`} className="object-cover w-full h-full border" />
            <div className="absolute inset-0 bg-black bg-opacity-50 z-0"></div>
            <div className="customWidth absolute inset-0 flex flex-col justify-center items-start  z-10 px-4">
              <h1 className="text-white text-3xl md:text-5xl font-bold mb-2">{slide.title}</h1>
              <p className="text-white text-base">{slide.description}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
};

export default HeroSection;
