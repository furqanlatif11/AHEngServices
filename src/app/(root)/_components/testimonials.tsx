"use client";
import React, { useRef } from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { motion } from "framer-motion"; // Import motion from framer-motion
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
import Image from "next/image";

const testimonials = [
  {
    name: "John Doe",
    position: "CEO, Tech Solutions",
    quote:
      "This company transformed our industrial processes with top-notch automation solutions. Highly recommend!",
    image: "/assets/images/user1.jpg",
  },
  {
    name: "Sarah Smith",
    position: "Operations Manager, Steel Corp",
    quote:
      "Excellent service! The automation system they installed has increased our efficiency drastically.",
    image: "/assets/images/user2.jpg",
  },
  {
    name: "Michael Brown",
    position: "Director, PetroChem Ltd",
    quote:
      "Professional team with great expertise. Their solutions have streamlined our operations like never before.",
    image: "/assets/images/user3.jpg",
  },
  {
    name: "Jane Williams",
    position: "CTO, InnovateX",
    quote:
      "The automation solutions provided were cutting-edge and exceeded our expectations. Great team!",
    image: "/assets/images/user4.jpg",
  },
  {
    name: "David Johnson",
    position: "Manager, IndustrialTech",
    quote:
      "Very professional service! Their expertise helped us optimize our production line efficiently.",
    image: "/assets/images/user5.jpg",
  },
];

// Custom Arrow Components
const PrevArrow = ({ onClick }: { onClick?: () => void }) => (
  <button
  onClick={onClick}
  className="p-3 border border-primaryBlue text-primaryBlue rounded-full hover:bg-primaryBlue hover:text-white transition-colors duration-300"
>
  <FaChevronLeft className="text-inherit text-lg" />
</button>

);

const NextArrow = ({ onClick }: { onClick?: () => void }) => (
  <button
  onClick={onClick}
  className="p-3 bg-primaryBlue border group border-primaryBlue rounded-full hover:bg-secondaryBlue transition-colors duration-300"
>
  <FaChevronRight className="text-white text-lg group-hover:text-primaryBlue transition" />
</button>

);

const TestimonialCarousel = () => {
  const sliderRef = useRef<Slider>(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 1000,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 4,
    slidesToScroll: 1,
    pauseOnHover: true,
    arrows: false, // Hide default arrows
    centerMode: true,
    centerPadding: "0px", // Ensures the center card is in focus
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
    ],
  };

  return (
    <section className="py-16">
      <div className="customWidth mx-auto text-center">
        <motion.h2
          className="sectionHeading font-bold text-primaryDark mb-8"
          whileInView={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8 }}
        >
          WHAT OUR CLIENTS SAY
        </motion.h2>

        {/* Testimonial Slider */}
        <div className="relative">
          <Slider ref={sliderRef} {...settings}>
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                className="transform transition-transform duration-500 ease-in-out group hover:scale-105"
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 50 }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <div className="relative border bg-white p-8 rounded-lg shadow-lg mx-4 group-hover:shadow-2xl transition-all duration-500">
                  <Image
                    src={testimonial.image}
                    alt={testimonial.name}
                    width={80}
                    height={80}
                    className="w-20 h-20 mx-auto rounded-full mb-4 border-4 border-gray-300 object-cover"
                  />
                  <p className="text-lg text-primaryDark italic">&ldquo;{testimonial.quote}&rdquo;</p>

                  <h3 className="mt-4 text-xl font-semibold text-blue-600">
                    {testimonial.name}
                  </h3>
                  <p className="text-orange-500">{testimonial.position}</p>
                </div>
              </motion.div>
            ))}
          </Slider>

          {/* Navigation Arrows (Centered Below the Testimonials) */}
          <div className="flex justify-center mt-6 space-x-3">
            <PrevArrow onClick={() => sliderRef.current?.slickPrev()} />
            <NextArrow onClick={() => sliderRef.current?.slickNext()} />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialCarousel;
