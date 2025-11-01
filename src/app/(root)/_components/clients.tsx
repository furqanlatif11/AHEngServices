"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";

// ==================== CONSTANTS ====================
const CLIENT_LOGOS = [
  { id: 1, name: "Etihad Sugar Mills", src: "/assets/images/etihadLogo.png" },
  { id: 2, name: "Sharif Group", src: "/assets/images/sharifGroupLogo.jpeg" },
  { id: 3, name: "RYK Mills Ltd", src: "/assets/images/RYKLogo.png" },
  { id: 4, name: "Nishat Chunian", src: "/assets/images/nishat-new.png" },
  { id: 5, name: "Noon Sugar Mills", src: "/assets/images/images.png" },
  { id: 6, name: "Hunza Sugar Mills", src: "/assets/images/Hunza-Sugar-Mill.webp" },
  { id: 7, name: "Friesland Campina Engro", src: "/assets/images/FrieslandCampina_Engro_logo.png" },
  { id: 8, name: "Sareena Textiles", src: "/assets/images/sareena.png" },
  { id: 9, name: "International Paper Mills", src: "/assets/images/International_Paper_Logo.png" },
  { id: 10, name: "Sazgar Engineering Works", src: "/assets/images/Ai-sazgar-logo-min.webp" },
  { id: 11, name: "Al Aziz Group", src: "/assets/images/al-aziz-logo.png" },
  { id: 12, name: "Safina", src: "/assets/images/safina-logo.png" },
  { id: 13, name: "Adam", src: "/assets/images/adam.gif" },
  { id: 14, name: "Services", src: "/assets/images/services-logo.png" },
  { id: 15, name: "Macca", src: "/assets/images/macca-logo.png" },
];

const STATS = [
  { value: "200+", label: "Global Clients" },
  { value: "98%", label: "Retention Rate" },
  { value: "25+", label: "Years Experience" },
];

const ANIMATION_CONFIG = {
  normal: { duration: 40 },
  slow: { duration: 120 },
};

// ==================== TYPES ====================
interface ClientLogo {
  id: number;
  name: string;
  src: string;
}

interface LogoCardProps {
  client: ClientLogo;
  index: number;
}

interface ScrollRowProps {
  logos: ClientLogo[];
  direction: "left" | "right";
  speed: number;
  rowId: string;
}

interface StatCardProps {
  value: string;
  label: string;
  index: number;
}

// ==================== LOGO CARD COMPONENT ====================
const LogoCard: React.FC<LogoCardProps> = ({ client, index }) => {
  return (
    <motion.div
      className="flex-shrink-0"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
    >
      <div className="group relative">
        <div className="bg-white hover:bg-gray-50 rounded-xl p-6 sm:p-8 w-40 sm:w-48 h-28 sm:h-32 flex items-center justify-center transition-all duration-200 cursor-pointer border border-gray-200 hover:border-gray-300">
          <img
            src={client.src}
            alt={`${client.name} logo`}
            className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-90 transition-opacity duration-200 filter grayscale group-hover:grayscale-0"
            loading="lazy"
          />
        </div>
        
        {/* Simple tooltip */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-gray-900 text-white px-3 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap pointer-events-none">
          {client.name}
        </div>
      </div>
    </motion.div>
  );
};

// ==================== SCROLL ROW COMPONENT ====================
const ScrollRow: React.FC<ScrollRowProps> = ({ logos, direction, speed, rowId }) => {
  const isLeftScroll = direction === "left";
  const duration = speed === 1 ? ANIMATION_CONFIG.normal.duration : ANIMATION_CONFIG.slow.duration;
  const distance = -200 * logos.length / 4;

  return (
    <div className="relative overflow-hidden">
      <motion.div
        className="flex gap-4 sm:gap-6"
        animate={{
          x: isLeftScroll ? [0, distance] : [distance, 0],
        }}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: duration,
            ease: "linear",
          },
        }}
      >
        {logos.map((client, index) => (
          <LogoCard key={`${rowId}-${client.id}-${index}`} client={client} index={index} />
        ))}
      </motion.div>
    </div>
  );
};

// ==================== STAT CARD COMPONENT ====================
const StatCard: React.FC<StatCardProps> = ({ value, label, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="text-center min-w-[120px] sm:min-w-[140px]"
    >
      <div className="text-3xl sm:text-4xl font-light text-gray-900 mb-1">
        {value}
      </div>
      <div className="text-xs sm:text-sm text-gray-500 font-normal">
        {label}
      </div>
    </motion.div>
  );
};

// ==================== MAIN COMPONENT ====================
const TopClients: React.FC = () => {
  const [speed, setSpeed] = useState<number>(1);

  // Create seamless infinite scroll arrays
  const infiniteLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS, ...CLIENT_LOGOS];
  const halfLength = Math.ceil(infiniteLogos.length / 2);
  const topRowLogos = infiniteLogos.slice(0, halfLength);
  const bottomRowLogos = infiniteLogos.slice(halfLength);

  const handleMouseEnter = () => setSpeed(0.3);
  const handleMouseLeave = () => setSpeed(1);

  return (
    <section className="relative py-16 sm:py-20 md:py-24 bg-white overflow-hidden">
      {/* Header Section */}
      <div className="text-center mb-12 sm:mb-16 px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
       

          {/* Clean title */}
          <h2 className="sectionHeading font-light text-primaryBlue mb-4 sm:mb-6">
            Trusted by{" "}
            <span className="font-normal text-gray-700">
              Industry Leaders
            </span>
          </h2>

          {/* Minimal divider */}
        

          {/* Simple description */}
          <p className="text-gray-500 text-sm sm:text-base md:text-lg font-light max-w-2xl mx-auto">
            Join the companies that choose excellence
          </p>
        </motion.div>
      </div>

      {/* Infinite Scroll Container */}
      <div
        className="relative mb-12 sm:mb-16 md:mb-20"
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        {/* Subtle edge fades */}
        <div className="absolute left-0 top-0 w-1/6 sm:w-1/5 h-full bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-1/6 sm:w-1/5 h-full bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />

        {/* Top Row */}
        <div className="mb-6 sm:mb-8">
          <ScrollRow logos={topRowLogos} direction="left" speed={speed} rowId="top" />
        </div>

        {/* Bottom Row */}
        <div>
          <ScrollRow logos={bottomRowLogos} direction="right" speed={speed} rowId="bottom" />
        </div>
      </div>

     

      {/* Minimal CTA */}
     
    </section>
  );
};

export default TopClients;