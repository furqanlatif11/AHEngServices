"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import { motion } from "framer-motion";

const slides = [
  {
    image: "/assets/images/1004589.webp",
    title: "Reduce Downtime. Increase Plant Efficiency.",
    description:
      "We design and implement industrial automation systems that keep your operations running without interruption.",
    link: "/service/installation",
  },
  {
    image: "/assets/images/plcHeaderHeroImage.webp",
    title: "Smart PLC Systems Built for Real Industry",
    description:
      "Custom automation solutions using Siemens, Allen-Bradley & Mitsubishi — built for reliability.",
    link: "/service/plc-programming",
  },
  {
    image: "/assets/images/commisioningNewImage.webp",
    title: "From Setup to Commissioning — Done Right",
    description:
      "We ensure your systems perform exactly as expected from day one — no surprises.",
    link: "/service/commissioning",
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="mt-20">
      <div className="relative mx-2 md:mx-20 rounded-3xl overflow-hidden h-[80vh]">
        {/* Background */}
        <Image
          src={slides[current].image}
          alt={slides[current].title}
          fill
          priority
          className="object-cover"
        />

        {/* Dark Overlay */}
        <div className="absolute inset-0 bg-black/65" />

        {/* Content */}
        <div className="absolute inset-0 flex items-center">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl px-6 md:px-16 text-white"
          >
            {/* Badge */}
            <div className="mb-4 inline-block bg-white/10 border border-white/20 text-xs px-4 py-2 rounded-full">
              Since 2018 • Industrial Automation Experts
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold leading-tight mb-4">
              {slides[current].title}
            </h1>

            {/* Description */}
            <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-6 leading-relaxed">
              {slides[current].description}
            </p>

            {/* CTA */}
            <div className="flex flex-wrap gap-4 mb-8">
              {/* Primary CTA */}
              <Link href="/contact">
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  className="
        group flex items-center gap-3
        bg-white text-black
        px-6 py-3 rounded-full
        font-medium
        shadow-lg hover:shadow-xl
        transition-all duration-300
      "
                >
                  <span>Request a Quote</span>

                  <div
                    className="
        w-8 h-8 flex items-center justify-center
        rounded-full bg-black text-white
        transition-all duration-300
        group-hover:translate-x-1 group-hover:-translate-y-1
      "
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </Link>

              {/* Secondary CTA */}
              <Link href={slides[current].link}>
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  className="
        group flex items-center gap-3
        border border-white/40 text-white
        px-6 py-3 rounded-full
        font-medium
        backdrop-blur-sm
        hover:bg-white hover:text-black
        transition-all duration-300
      "
                >
                  <span>View Services</span>

                  <div
                    className="
        w-8 h-8 flex items-center justify-center
        rounded-full border border-white/50
        transition-all duration-300
        group-hover:bg-black group-hover:text-white
        group-hover:translate-x-1 group-hover:-translate-y-1
      "
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </motion.div>
              </Link>
            </div>

            {/* Proof Stats */}
            <div className="flex gap-6 text-sm text-gray-300">
              <div>
                <p className="text-white font-semibold max-md:text-lg text-2xl">200+</p>
                <p>Projects Delivered</p>
              </div>
              <div>
                <p className="text-white font-semibold max-md:text-lg text-2xl">50+</p>
                <p>Industrial Clients</p>
              </div>
              <div>
                <p className="text-white font-semibold max-md:text-lg text-2xl">24/7</p>
                <p>Support Availability</p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Controls */}
        <div className="absolute bottom-6 right-6 flex gap-3">
          <button
            onClick={() =>
              setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1))
            }
            className="p-3 bg-white/20 rounded-full backdrop-blur-md"
          >
            <ChevronLeft color="#ffffff" />
          </button>

          <button
            onClick={() => setCurrent((prev) => (prev + 1) % slides.length)}
            className="p-3 bg-white/20 rounded-full backdrop-blur-md"
          >
            <ChevronRight color="#ffffff" />
          </button>
        </div>
      </div>
    </section>
  );
}
