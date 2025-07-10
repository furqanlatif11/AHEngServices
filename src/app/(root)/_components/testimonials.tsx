"use client";
import React, { useRef } from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import Image from "next/image";
import { motion } from "framer-motion";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const testimonials = [
  {
    name: "Asif Jameel",
    position: "Procurement Dept., Etihad Sugar Mills",
    quote:
      "This company transformed our industrial processes. Reliable, smart and futuristic solutions!",
    image: "/assets/images/user1.jpg",
  },
  {
    name: "M. Hassan",
    position: "CEO, Industrial Tech Autoamtion",
    quote:
      "Automation at its best! Our operations are smoother and smarter than ever.",
    image: "/assets/images/user2.jpg",
  },
  {
    name: "Haji Ahmad",
    position: "Procurement, Ramzan Sugar Mills",
    quote:
      "Their team is knowledgeable and professional. Great experience overall.",
    image: "/assets/images/user3.jpg",
  },
];

const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
  <button
    onClick={onClick}
    className="p-3 text-white bg-blue-500 hover:bg-blue-700 rounded-full shadow transition"
  >
    <FaChevronLeft />
  </button>
);

const NextArrow = ({ onClick }: { onClick?: () => void }) => (
  <button
    onClick={onClick}
    className="p-3 text-white bg-blue-500 hover:bg-blue-700 rounded-full shadow transition"
  >
    <FaChevronRight />
  </button>
);

const TestimonialCarousel = () => {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    infinite: true,
    speed: 700,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToShow: 3,
    centerMode: true,
    centerPadding: "0",
    arrows: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: { slidesToShow: 2, centerMode: false },
      },
      {
        breakpoint: 768,
        settings: { slidesToShow: 1, centerMode: false },
      },
    ],
  };

  return (
    <section className="relative py-20 bg-gradient-to-b from-[#0f172a] to-[#1e293b] overflow-hidden">
      {/* Background Circles */}
      <div className="absolute -top-24 -left-24 w-72 h-72 bg-blue-500/30 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-0 -right-24 w-96 h-96 bg-purple-500/20 rounded-full blur-2xl animate-pulse"></div>

      <div className="container mx-auto px-6">
        <motion.h2
          className="text-center text-4xl font-bold text-white mb-12"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          VOICES OF TRUST
        </motion.h2>

        <Slider ref={sliderRef} {...settings}>
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              className="px-4"
              transition={{ duration: 0.4 }}
            >
              <div className="bg-white/10 backdrop-blur-lg text-white p-8 rounded-xl shadow-lg min-h-[300px] flex flex-col items-center justify-center border border-white/20">
                {/* <Image
                  src={testimonial.image}
                  alt={testimonial.name}
                  width={80}
                  height={80}
                  className="rounded-full mb-4 border-4 border-white/30 object-cover"
                /> */}
                <p className="italic mb-4 text-center text-xl text-white/90">
                  &ldquo;{testimonial.quote}&rdquo;
                </p>
                <h3 className="font-semibold text-lg">{testimonial.name}</h3>
                <span className="text-blue-300 text-sm">
                  {testimonial.position}
                </span>
              </div>
            </motion.div>
          ))}
        </Slider>

        {/* Arrows */}
        <div className="flex justify-center mt-8 space-x-4">
          <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
          <NextArrow onClick={() => sliderRef.current?.slickNext()} />
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
