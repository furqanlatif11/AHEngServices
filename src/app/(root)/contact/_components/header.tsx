"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";

const Header: React.FC = () => {
  const services = [
    {
      icon: "/assets/images/emailusIcon.svg",
      title: "Send a Query",
      description:
        "Have a question? Send us an email and we'll respond shortly.",
      actionText: "Send Email",
      actionLink: "mailto:sales@ahengineeringservices.com",
    },
    {
      icon: "/assets/images/contactusIcon.svg",
      title: "Call Us",
      description: "Speak directly with our team for immediate assistance.",
      actionText: "Call Now",
      actionLink: "tel:+923218468477",
    },
    {
      icon: "/assets/images/visitusIcon.svg",
      title: "Visit Us",
      description: "Stop by our office — we’d love to meet you in person.",
      actionText: "Open Map",
      actionLink: "https://maps.google.com/?q=AH+Engineering+Services",
    },
    {
      icon: "/assets/images/consultationIcon.svg",
      title: "24/7 Support",
      description: "We’re here to help anytime, day or night.",
      actionText: "Live Support",
      actionLink: "mailto:faizan@ahengineeringservices.com",
    },
  ];

  return (
    <>
      <section
        className="relative h-[70vh] flex flex-col items-center justify-center bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 text-white rounded-b-3xl"
        style={{
          backgroundImage: `url('/assets/images/contactHeader.webp')`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-black opacity-50 rounded-b-3xl" />
        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            Get in Touch with Our Team
          </motion.h1>
          <motion.p
            className="text-base sm:text-xl md:text-base mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.5 }}
          >
            We&rsquo;re here to answer your questions and provide the support you
            need.
          </motion.p>
        </div>
      </section>

      <section className="customWidth grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 justify-center gap-6 py-12 px-6 relative bottom-36 md:bottom-">
        {services.map((service, index) => (
          <motion.div
            key={index}
            className="bg-white border hover:border-primaryBlue p-6 rounded-xl shadow-lg text-start flex flex-col items-start"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.3 }}
            whileHover={{ scale: 1.05 }}
          >
            <Image
              src={service.icon}
              alt={`${service.title} Icon`}
              width={60}
              height={60}
              className="mb-4"
            />
            <h2 className="text-xl font-semibold mb-2 text-gray-900">
              {service.title}
            </h2>
            <p className="text-primaryDark mb-4">{service.description}</p>
            <Link
              href={service.actionLink}
              className="mt-auto bg-white border text-sm border-gray-400 rounded-full text-gray-400 px-4 py-2  hover:border-primaryBlue hover:text-primaryBlue transition"
              target="_blank"
              rel="noopener noreferrer"
            >
              {service.actionText}
            </Link>
          </motion.div>
        ))}
      </section>
    </>
  );
};

export default Header;
