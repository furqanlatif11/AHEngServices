"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function HeroSection() {
  const phrases = [
    "Tank Level Automation",
    "PLC & SCADA Systems",
    "Industrial Instrumentation",
    "Depot Digitization",
  ];

  const [index, setIndex] = React.useState(0);

  React.useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % phrases.length);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section>
      <div className="relative overflow-hidden h-[90vh]">

        {/* VIDEO BACKGROUND */}
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          className="absolute inset-0 w-full h-full object-cover"
          poster="/assets/images/hero-fallback.webp"
        >
          <source src="/assets/images/aheHeaderVideo.webm" type="video/mp4" />
        </video>

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/60 to-black/30" />

        {/* CONTENT WRAPPER */}
        <div className="absolute inset-0 flex items-center justify-center sm:justify-start px-6 customWidth">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl text-white text-center sm:text-left"
          >
            {/* BADGE */}
            <div className="mb-4 inline-block sm:mx-0 mx-auto bg-white/10 border border-white/20 text-xs px-4 py-2 rounded-full backdrop-blur">
              Industrial Automation • Since 2000
            </div>

            {/* HEADLINE */}
            <h1 className="text-4xl sm:text-4xl md:text-6xl font-semibold leading-tight mb-6">
              Eliminate Downtime.

              <span className="block text-primaryBlue h-[1.2em] relative overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={index}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="absolute left-0 w-full"
                  >
                    {phrases[index]}
                  </motion.span>
                </AnimatePresence>
              </span>
            </h1>

            {/* DESCRIPTION */}
            <p className="text-gray-300 text-sm sm:text-base md:text-lg mb-8 leading-relaxed">
              We design, supply, and implement automation systems that keep your
              plant running reliably — with real-time control, accurate data,
              and zero guesswork.
            </p>

            {/* CTA BUTTONS */}
            <div className="flex flex-row flex-nowrap sm:flex-wrap justify-center sm:justify-start gap-3 sm:gap-4 mb-10">

              {/* PRIMARY BUTTON */}
              <Link href="/contact">
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center gap-2 sm:gap-3 bg-white text-black 
                             px-4 py-2 sm:px-6 sm:py-2 rounded-full font-medium shadow-lg
                             whitespace-nowrap text-sm sm:text-base"
                >
                  <span>Consultation</span>
                  <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full bg-black text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition">
                    <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </motion.div>
              </Link>

              {/* SECONDARY BUTTON */}
              <Link href="/projects">
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  className="group flex items-center gap-2 sm:gap-3 border border-white/40 text-white
                             px-4 py-2 sm:px-6 sm:py-2 rounded-full backdrop-blur-sm
                             hover:bg-white hover:text-black transition-all duration-300
                             whitespace-nowrap text-sm sm:text-base"
                >
                  <span>Projects</span>
                  <div className="w-6 h-6 sm:w-8 sm:h-8 flex items-center justify-center rounded-full border border-white/50 group-hover:bg-black group-hover:text-white group-hover:translate-x-1 group-hover:-translate-y-1 transition">
                    <ArrowUpRight className="w-3 h-3 sm:w-4 sm:h-4" />
                  </div>
                </motion.div>
              </Link>
            </div>

            {/* STATS */}
            <div className="flex justify-center sm:justify-start gap-6 sm:gap-8 text-sm text-gray-300">
              <div>
                <p className="text-white text-2xl font-semibold">200+</p>
                <p>Projects</p>
              </div>
              <div>
                <p className="text-white text-2xl font-semibold">50+</p>
                <p>Clients</p>
              </div>
              <div>
                <p className="text-white text-2xl font-semibold">24/7</p>
                <p>Support</p>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}