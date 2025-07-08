"use client";

import React, { useRef } from "react";
import Slider from "react-slick";
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import ButtonLink from "@/app/_components/ui/button";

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
    fade: true,
    arrows: false, // Disable default arrows
  };

  const slides = [
    {
      image: "/assets/images/1004589.webp",
      title: "Seamless Industrial Installation Solutions",
      description:
        "Our team provides end-to-end industrial automation installation services, ensuring precise integration of control panels, sensors, transmitters, actuators, and other field devices. Whether you're setting up a new plant or upgrading an existing system, we ensure minimal downtime, strict safety compliance, and smooth operational start-up tailored to your specific industry requirements.",
      link: "/service/installation",
    },
    {
      image: "/assets/images/905357.webp",
      title: "Customized PLC Programming for Automation",
      description:
        "Our engineers develop robust and scalable PLC programs that streamline industrial operations. We work with leading PLC brands such as Siemens, Allen-Bradley, Mitsubishi, and Delta to create solutions for machine automation, process control, and safety interlocks. From ladder logic to structured text, we deliver well-documented, maintainable code customized to meet your plant’s workflow, efficiency goals, and safety standards.",
      link: "/service/plc-programming",
    },
    {
      image: "/assets/images/225911.webp",
      title: " Efficient & Reliable System Commissioning",
      description:
        "We specialize in the commissioning of electrical and automation systems, verifying every component and logic sequence for accuracy and performance. Our experts conduct thorough testing, calibration, and validation to ensure the system operates exactly as intended. We support clients through FAT/SAT, documentation, troubleshooting, and on-site adjustments to guarantee long-term reliability and operational excellence.",
      link: "/service/commissioning",
    },
    {
      image: "/assets/images/1315612.webp",
      title: "A Complete Range of Industrial Automation Products",
      description:
        "AH Engineering Services offers a wide range of high-quality industrial automation products including PLCs, HMIs, VFDs, sensors, relays, SCADA systems, and control accessories. We partner with globally recognized brands to provide durable, efficient, and cost-effective products that ensure the reliability and scalability of your automation systems. Whether for new projects or replacements, we have the right components to power your processes.",
      link: "/service/products",
    },
  ];

  return (
    <section className="relative w-full">
      <Slider ref={sliderRef} {...settings}>
        {slides.map((slide, index) => (
          <div
            key={index}
            className="relative h-[80dvh]  md:h-[90dvh] flex flex-col justify-center items-center text-center"
          >
            <Image
              src={slide.image}
              alt={`Slide ${index + 1}`}
              className=" object-cover w-full h-full"
              width={500}
              height={500}
            />
            <div className=" absolute inset-0 bg-black bg-opacity-50 z-0"></div>
            <div className="customWidth absolute inset-0 flex flex-col justify-center items-center z-10 px-4 text-start">
              <h1 className="text-white  text-3xl md:text-5xl text-center font-bold mb-2">
                {slide.title}
              </h1>
              <p className="text-white text-center md:text-lg w-full">
                {slide.description}
              </p>
              <ButtonLink
                label="Explore More"
                link={slide.link}
                variant="solid"
              />

              {/* Custom Navigation Arrows */}
              <div className="flex items-center gap-4 mt-8">
                <button
                  onClick={() => sliderRef.current?.slickPrev()}
                  className="bg-transparent  p-3 border border-white hover:bg-secondaryBlue group rounded-full  transition-all"
                >
                  <ChevronLeft className="text-white w-6 h-6 group-hover:text-primaryBlue transition-colors" />
                </button>
                <button
                  onClick={() => sliderRef.current?.slickNext()}
                  className="bg-white bg-opacity-100 p-3 rounded-full hover:bg-secondaryBlue transition-all"
                >
                  <ChevronRight className="text-primaryBlue w-6 h-6" />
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
