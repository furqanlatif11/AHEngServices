"use client";

import React from "react";
import { motion } from "framer-motion";

const Header: React.FC = () => {
  const services = [
    { value: "98%", label: "Efficiency Increase" },
    { value: "200+", label: "Projects Completed" },
    { value: "15+", label: "Years Experience" },
    { value: "24/7", label: "Support Available" },
  ];
  return (
    <>
      <section
        className="relative h-[80vh] flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-b-3xl"
        style={{
          backgroundImage: `url('/assets/images/servicesImages.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {/* Overlay for better text contrast */}
        <div className="absolute inset-0 bg-black opacity-50 rounded-b-3xl"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          {/* Headline Section */}
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Innovating the Future of Industrial Automation
          </motion.h1>
          <motion.p
            className="text-base sm:text-xl md:text-base mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            A. H. Engineering Services provides cutting-edge solutions for
            industrial automation, commissioning, and field automation, tailored
            to your business needs.
          </motion.p>

          {/* Action Buttons */}
          <div className="flex gap-2.5 justify-center">
            {/* <motion.a
              href=""
              className="font-sans flex justify-center gap-2 items-center px-4 py-2 shadow-xl text-base text-gray-50 bg-primaryBlue backdrop-blur-md lg:font-semibold border-gray-50 relative z-10 overflow-hidden border-2 rounded-full group before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FFFFFF] hover:text-black before:-z-10 before:aspect-square before:hover:scale-200 before:hover:duration-500"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 1 }}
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
            </motion.a> */}

            <motion.a
              href="/contact"
              className="font-sans flex justify-center gap-2 items-center px-6 py-2 shadow-xl text-base text-gray-50  backdrop-blur-md lg:font-semibold border-gray-50 relative z-10 overflow-hidden border-2 rounded-full group before:absolute before:w-full before:transition-all before:duration-700 before:hover:w-full before:-left-full before:hover:left-0 before:rounded-full before:bg-[#FFFFFF] hover:text-black before:-z-10 before:aspect-square before:hover:scale-200 before:hover:duration-500"
              type="button"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1.4, delay: 1 }}
            >
              Contact Us
            </motion.a>
          </div>
        </div>
      </section>
      <section className="customWidth grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center gap-6 py-12 px-6 relative bottom-36 md:bottom-16">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white p-6 rounded-xl shadow-lg text-center flex flex-col items-center"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            <h2 className="text-4xl font-bold text-blue-600">
              {service.value}
            </h2>
            <p className="text-gray-700 text-lg mt-2">{service.label}</p>
          </motion.div>
        ))}
      </section>
    </>
  );
};

export default Header;
