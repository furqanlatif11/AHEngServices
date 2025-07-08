"use client";
import React from "react";
import { motion } from "framer-motion";

const clientLogos = [
  { name: "Etihad Sugar Mills", src: "/assets/images/etihadLogo.png" },
  { name: "Sharif Group", src: "/assets/images/sharifGroupLogo.jpeg" },
  { name: "RYK Millls Ltd", src: "/assets/images/RYKLogo.png" },
  { name: "Nishat Chunian", src: "/assets/images/nishat-new.png" },
  { name: "Noon Sugar Mills", src: "/assets/images/images.png" },
  { name: "Hunza Sugar Mills", src: "/assets/images/Hunza-Sugar-Mill.webp" },
  {
    name: "Friesland Campina Engro",
    src: "/assets/images/FrieslandCampina_Engro_logo.png",
  },
  { name: "Sareena Textiles", src: "/assets/images/sareena.png" },
  {
    name: "International Paper Mills",
    src: "/assets/images/International_Paper_Logo.png",
  },
  {
    name: "Sazgar Engineering Works",
    src: "/assets/images/Ai-sazgar-logo-min.webp",
  },
  {
    name: "All Aziz Group of Companies",
    src: "/assets/images/al-aziz-logo.png",
  },
  { name: "International Paper Mills", src: "/assets/images/safina-logo.png" },
  { name: "International Paper Mills", src: "/assets/images/adam.gif" },
  {
    name: "International Paper Mills",
    src: "/assets/images/services-logo.png",
  },
  { name: "International Paper Mills", src: "/assets/images/macca-logo.png" },
];

const TopClients: React.FC = () => {
  return (
    <motion.section
      className="py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="container customWidth mx-auto px-6 lg:px-0 text-center ">
        <h2 className="sectionHeading font-bold text-primaryDark">
          OUR RICH PORTFOLIO
        </h2>
        <p className="mt-4 text-primaryDark max-w-2xl mx-auto">
          We’re proud to have worked with some of the most respected companies
          in their industries.
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 mt-12 items-center justify-center">
          {clientLogos.map((client, index) => (
            <motion.div
              key={index}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <img
                src={client.src}
                alt={client.name}
                className="h-16 w-auto object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

export default TopClients;
