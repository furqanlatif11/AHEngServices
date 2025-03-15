"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Define TypeScript type for services
type Service = {
  title: string;
  image: string;
  number: number;
  label: string;
  link: string;
};

const Services: React.FC = () => {
  // const [isModalOpen, setIsModalOpen] = useState(false);

  // Services Data
  const services: Service[] = [
    {
      title: "Installation",
      image: "/assets/images/commisioning.png",
      number: 1,
      label: "Expert Setup",
      link: "/service/installation",
    },
    {
      title: "Commissioning",
      image: "/assets/images/commisioning.png",
      number: 2,
      label: "Seamless Integration",
      link: "/service/installation",
    },
    {
      title: "PLC Programming",
      image: "/assets/images/commisioning.png",
      number: 3,
      label: "Advanced Automation",
      link: "",
    },
    {
      title: "Technical Support",
      image: "/assets/images/commisioning.png",
      number: 4,
      label: "24/7 Assistance",
      link: "",
    },
  ];

  return (
    <section className="py-20 ">
      <div className="customWidth mx-auto px-6 lg:px-0">
        {/* Header Section */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="sectionHeading font-bold text-gray-900">
            Industrial Automation Solutions
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-gray-700">
            Delivering cutting-edge industrial automation services to enhance
            productivity, safety, and efficiency.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {services.map((service, index) => (
            <ServiceCard key={index} service={service} />
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          className="text-center mt-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-2xl font-bold">
            Need a Custom Automation Solution?
          </h2>
          <p className="">
            Our team of experienced engineers is ready to help you implement the
            perfect automation system for your specific requirements.
          </p>
          <button
            // onClick={() => setIsModalOpen(true)}
            className="bg-primaryBlue mt-6 text-white px-6 py-3 rounded-lg text-lg font-medium shadow-md hover:bg-blue-600 transition"
          >
            Get a Free Consultation
          </button>
        </motion.div>
      </div>
    </section>
  );
};

// Service Card Component
const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  return (
    <motion.div
      className="relative group overflow-hidden rounded-lg shadow-lg cursor-pointer"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
    >
      {/* Background Image */}
      <Image
        src={service.image}
        alt={service.title}
        width={500}
        height={500}
        className="w-full h-[500px] object-cover group-hover:scale-105 transition-transform duration-300"
      />

      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center text-center p-6">
        {/* Label Tag */}
        <span className="text-white bg-primaryBlue px-3 py-1 rounded text-sm">
          {service.label}
        </span>

        {/* Title */}
        <h3 className="text-white text-2xl font-bold mt-3">{service.title}</h3>

        {/* Learn More Button (Hidden Initially) */}
        <Link
          href={service.link}
          className="absolute bottom-2 left-20 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-500  bg-opacity-70 py-3 text-white text-center font-semibold"
        >
          Learn More
        </Link>
      </div>

      {/* Numbering at Bottom Left */}
      <span className="absolute bottom-4 left-4 text-white text-6xl font-bold">
        {service.number}
      </span>
    </motion.div>
  );
};

export default Services;
