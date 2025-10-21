"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";

const clientLogos = [
  { name: "Etihad Sugar Mills", src: "/assets/images/etihadLogo.png" },
  { name: "Sharif Group", src: "/assets/images/sharifGroupLogo.jpeg" },
  { name: "RYK Mills Ltd", src: "/assets/images/RYKLogo.png" },
  { name: "Nishat Chunian", src: "/assets/images/nishat-new.png" },
  { name: "Noon Sugar Mills", src: "/assets/images/images.png" },
  { name: "Hunza Sugar Mills", src: "/assets/images/Hunza-Sugar-Mill.webp" },
  { name: "Friesland Campina Engro", src: "/assets/images/FrieslandCampina_Engro_logo.png" },
  { name: "Sareena Textiles", src: "/assets/images/sareena.png" },
  { name: "International Paper Mills", src: "/assets/images/International_Paper_Logo.png" },
  { name: "Sazgar Engineering Works", src: "/assets/images/Ai-sazgar-logo-min.webp" },
  { name: "Al Aziz Group", src: "/assets/images/al-aziz-logo.png" },
  { name: "Safina", src: "/assets/images/safina-logo.png" },
  { name: "Adam", src: "/assets/images/adam.gif" },
  { name: "Services", src: "/assets/images/services-logo.png" },
  { name: "Macca", src: "/assets/images/macca-logo.png" },
];

const TopClients: React.FC = () => {
  const [speed, setSpeed] = useState(1);
  
  // Create multiple copies for truly seamless infinite scroll
  const infiniteLogos = [...clientLogos, ...clientLogos, ...clientLogos, ...clientLogos];
  
  // Split into two rows for visual interest
  const topRow = infiniteLogos.slice(0, infiniteLogos.length / 2);
  const bottomRow = infiniteLogos.slice(infiniteLogos.length / 2);

  return (
    <section className="relative py-24 bg-white overflow-hidden">
      {/* Clean, minimal header */}
      <div className="text-center mb-16 px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="sectionHeading font-extralight text-gray-900 tracking-tight">
            Trusted by{" "}
            <span className="font-semibold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Leaders
            </span>
          </h2>
          <p className="mt-4 text-gray-500 text-lg font-light">
            Join the companies that choose excellence
          </p>
        </motion.div>
      </div>

      {/* Main infinite scroll container */}
      <div 
        className="relative"
        onMouseEnter={() => setSpeed(0.3)}
        onMouseLeave={() => setSpeed(1)}
      >
        {/* Elegant edge fades */}
        <div className="absolute left-0 top-0 w-1/4 h-full bg-gradient-to-r from-white via-white to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 w-1/4 h-full bg-gradient-to-l from-white via-white to-transparent z-10 pointer-events-none" />
        
        {/* Top Row - Scrolling Left */}
        <div className="mb-8">
          <motion.div
            className="flex gap-8"
            animate={{
              x: [0, -50 * clientLogos.length * 2],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 50 / speed,
                ease: "linear",
              },
            }}
          >
            {topRow.map((client, index) => (
              <motion.div
                key={`top-${index}`}
                className="flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="bg-gray-50 hover:bg-white rounded-2xl p-8 w-48 h-32 flex items-center justify-center transition-all duration-300 hover:shadow-2xl group cursor-pointer border border-gray-100 hover:border-gray-200">
                  <img
                    src={client.src}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Bottom Row - Scrolling Right */}
        <div>
          <motion.div
            className="flex gap-8"
            animate={{
              x: [-50 * clientLogos.length * 2, 0],
            }}
            transition={{
              x: {
                repeat: Infinity,
                repeatType: "loop",
                duration: 60 / speed,
                ease: "linear",
              },
            }}
          >
            {bottomRow.map((client, index) => (
              <motion.div
                key={`bottom-${index}`}
                className="flex-shrink-0"
                whileHover={{ scale: 1.1 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <div className="bg-gray-50 hover:bg-white rounded-2xl p-8 w-48 h-32 flex items-center justify-center transition-all duration-300 hover:shadow-2xl group cursor-pointer border border-gray-100 hover:border-gray-200">
                  <img
                    src={client.src}
                    alt={client.name}
                    className="max-w-full max-h-full object-contain opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                    loading="lazy"
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
        
        {/* Hover indicator */}
        <motion.div
          className="absolute top-4 right-4 bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: speed === 0.3 ? 1 : 0 }}
          transition={{ duration: 0.2 }}
        >
          Hover to slow down
        </motion.div>
      </div>

      {/* Simple stats */}
      <motion.div 
        className="mt-20 flex justify-center gap-16 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <div>
          <div className="text-4xl font-light text-gray-900">200+</div>
          <div className="text-sm text-gray-500 mt-1">Global Clients</div>
        </div>
        <div>
          <div className="text-4xl font-light text-gray-900">98%</div>
          <div className="text-sm text-gray-500 mt-1">Retention Rate</div>
        </div>
        <div>
          <div className="text-4xl font-light text-gray-900">25+</div>
          <div className="text-sm text-gray-500 mt-1">Years Experience</div>
        </div>
      </motion.div>
    </section>
  );
};

export default TopClients;