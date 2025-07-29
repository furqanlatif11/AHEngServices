"use client";

import React from "react";
import { motion } from "framer-motion";
import { FaTools, FaIndustry, FaRobot, FaAward } from "react-icons/fa";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const stats = [
  { id: 1, value: "1500+", label: "Projects Completed" },
  { id: 2, value: "99%", label: "Client Retention" },
  { id: 3, value: "20+", label: "Industries Covered" },
  { id: 4, value: "25+", label: "Years in Business" },
];

const features = [
  {
    id: 1,
    icon: <FaTools size={30} />,
    title: "Certified Experts",
    description:
      "Engineers with deep domain knowledge and hands-on field experience.",
  },
  {
    id: 2,
    icon: <FaIndustry size={30} />,
    title: "Industrial Edge",
    description:
      "Built for industries with real-time automation and smart systems.",
  },
  {
    id: 3,
    icon: <FaRobot size={30} />,
    title: "Future-Ready Tech",
    description:
      "We embrace AI, IoT, and ML for next-gen industrial intelligence.",
  },
  {
    id: 4,
    icon: <FaAward size={30} />,
    title: "Trust-Winning Legacy",
    description:
      "Recognized for quality, reliability, and impactful innovation.",
  },
];

const sliderSettings = {
  dots: false,
  infinite: true,
  speed: 500,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
  arrows: false,
  slidesToShow: 2,
  slidesToScroll: 1,
};

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-primaryDark my-20">
      <div className="customWidth  mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-10 items-center ">
        {/* Right: Heading and Stats */}
        <motion.div
          className="space-y-10 "
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="space-y-4">
            <span className="uppercase text-sm tracking-widest text-primaryBlue block">
              Trusted by Industries
            </span>
            <h2 className="text-4xl font-bold text-white leading-tight">
              Why Businesses <span className="text-primaryBlue">Choose Us</span>
            </h2>
            <p className="text-white text-base max-w-lg">
              We bring together innovation, real-world experience, and
              industry-leading technology to drive measurable results.
            </p>
          </div>

          {/* Stats Row */}
          <div className="grid grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="bg-white border border-gray-200 rounded-xl shadow hover:shadow-lg transition p-6 text-center"
              >
                <h3 className="text-3xl font-extrabold text-primaryBlue">
                  {stat.value}
                </h3>
                <p className="text-sm text-primaryDark mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
        {/* Left: Feature Slider Styled Like Industries */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Slider {...sliderSettings}>
            {features.map((feature, index) => (
              <div key={feature.id} className="p-2">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="bg-white/5  group text-white border border-primaryBlue rounded-2xl rounded-tr-[50px] p-6 backdrop-blur-md shadow-xl h-[430px] flex flex-col justify-between"
                >
                  <div className="flex items-start mb-4">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 p-2 text-white text-xl">
                      {feature.icon}
                    </div>
                  </div>
                  <div className="mt-auto">
                    <h4 className="text-lg font-semibold mb-2">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-300">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              </div>
            ))}
          </Slider>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
