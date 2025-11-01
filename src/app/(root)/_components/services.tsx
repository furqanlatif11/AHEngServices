"use client";
import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";

// Define TypeScript type for services
type Service = {
  title: string;
  image: string;
  number: string | number;
  label: string;
  link: string;
};
const Services: React.FC = () => {
  // const [isModalOpen, setIsModalOpen] = useState(false);

  // Services Data
  const services: Service[] = [
    {
      title: "INSTALLATION",
      image: "/assets/images/Installation.png",
      number: "1.",
      label: "Expert Setup",
      link: "/service/installation",
    },
    {
      title: "COMMISSIONING",
      image: "/assets/images/Commionisng.png",
      number: "2.",
      label: "Seamless Integration",
      link: "/service/commissioning",
    },
    {
      title: "PLC PROGRAMMING",
      image: "/assets/images/PLC Programming.png",
      number: "3.",
      label: "Advanced Automation",
      link: "/service/plc-programming",
    },
    {
      title: "PRODUCTS SUPPLIER",
      image: "/assets/images/supplier.png",
      number: "4.",
      label: "Wide Products Range",
      link: "/products",
    },
  ];

  return (
    <section className="py-10 ">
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
            Industrial{" "}
            <span className="font-normal text-gray-700">Automation Services</span>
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
      <Link href={service.link}>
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
          <h3 className="text-white text-2xl font-bold mt-3">
            {service.title}
          </h3>

          {/* Learn More Button (Hidden Initially) */}
          <p className="absolute bottom-2 left-20 w-full transform translate-y-full group-hover:translate-y-0 transition-transform duration-500  bg-opacity-70 py-3 text-white text-center font-semibold">
            Learn More
          </p>
        </div>
      </Link>

      {/* Numbering at Bottom Left */}
      <h5 className="absolute bottom-4 left-4 text-white text-6xl font-bold">
        {service.number}
      </h5>
    </motion.div>
  );
};

export default Services;
