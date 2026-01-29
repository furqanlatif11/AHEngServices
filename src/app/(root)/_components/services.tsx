"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

// Define TypeScript type for services
type Service = {
  title: string;
  image: string;
  number: string | number;
  label: string;
  description: string;
  link: string;
};

const Services: React.FC = () => {
  // Services Data (Risk & Reliability Focused)
  const services: Service[] = [
    {
      title: "SYSTEM INSTALLATION",
      image: "/assets/images/Installation.png",
      number: "1.",
      label: "Built to Run Reliably",
      description:
        "Installed with proper loop integrity, grounding, and industrial safety standards to avoid early failures.",
      link: "/service/installation",
    },
    {
      title: "COMMISSIONING & STARTUP",
      image: "/assets/images/Commionisng.png",
      number: "2.",
      label: "Preventing Trips & Failures",
      description:
        "Thorough loop checking, interlock verification, and alarm testing before the system goes live.",
      link: "/service/commissioning",
    },
    {
      title: "PLC & CONTROL LOGIC",
      image: "/assets/images/PLC Programming.png",
      number: "3.",
      label: "Safe & Tested Automation",
      description:
        "Control logic engineered to avoid false trips, unsafe states, and operator confusion during operations.",
      link: "/service/plc-programming",
    },
    {
      title: "INSTRUMENTS & SYSTEMS",
      image: "/assets/images/supplier.png",
      number: "4.",
      label: "Proven in Plant Conditions",
      description:
        "Instruments selected based on temperature, vibration, and real industrial operating environments.",
      link: "/products",
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="customWidth mx-auto px-6 lg:px-0">
        {/* Header Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="sectionHeading font-light text-primaryBlue mb-4">
            Engineering Services for{" "}
            <span className="font-normal text-gray-700">
              Stable Plant Operations
            </span>
          </h2>

          <p className="mt-4 max-w-3xl mx-auto text-gray-700 leading-relaxed">
            Our services are designed for live industrial environments — where
            downtime, unsafe startups, and poor integration can cost far more
            than the system itself. We focus on reliability, safety, and
            long-term operational stability.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-14">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};

// Service Card Component
const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  return (
    <motion.div
      className="relative group h-[500px] rounded-xl overflow-hidden cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <Link href={service.link}>
        {/* Background Image */}
        <Image
          src={service.image}
          alt={service.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Default Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />

        {/* DEFAULT CONTENT */}
        <div className="absolute inset-0 flex flex-col text-center justify-center p-6 z-10 transition-opacity duration-300 group-hover:opacity-0">
          <div>
            <span className="text-center w-fit text-xs text-white bg-primaryBlue px-3 py-1 rounded-full mb-3">
              {service.label}
            </span>
          </div>

          <h3 className="text-white text-2xl font-bold leading-tight mt-3">
            {service.title}
          </h3>
        </div>

        {/* NUMBER */}
        <span className="absolute bottom-4 left-4 text-white text-6xl font-medium z-10">
          {service.number}
        </span>

        {/* HOVER OVERLAY */}
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
          <div className="absolute bottom-0 w-full p-6 transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500 ease-out">
            <h3 className="text-white text-xl font-semibold">
              {service.title}
            </h3>

            <p className="mt-3 text-sm text-gray-200 leading-relaxed">
              {service.description}
            </p>

            <button className="mt-5 inline-flex items-center gap-2 text-sm font-thin text-white bg-primaryBlue px-4 py-2 rounded-full hover:bg-primaryBlue/90 transition">
              See How We Reduce Risk <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

export default Services;
