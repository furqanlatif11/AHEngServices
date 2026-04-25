"use client";

import React, { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    name: "Engr. Adeel Hassan",
    role: "Plant Manager, Sunrise Textile Mills",
    review:
      "A. H. Engineering Services delivered an outstanding automation solution that increased our efficiency by 30%. Their professionalism and technical expertise are unmatched.",
  },
  {
    name: "Zubair Ahmed",
    role: "Maintenance Head, Zeenat Sugar Industries",
    review:
      "Their on-site PLC troubleshooting and SCADA integration was a game changer. We now experience minimum downtime and quicker diagnostics. Highly recommended!",
  },
  {
    name: "Maria Bashir",
    role: "Procurement Lead, National Foods Ltd.",
    review:
      "Reliable and quick service! AH Engineering’s team sourced and installed top-notch instrumentation within our deadline. Their post-installation support is truly impressive.",
  },
];

export default function Testimonial() {
  const [index, setIndex] = useState(0);
  const testimonial = testimonials[index];

  // Auto-play every 6 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () =>
    setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="w-full py-20 px-6 md:px-12 bg-white">
      <h2 className="sectionHeading font-bold text-center text-primaryBlue mb-16">
        What Our Clients Say
      </h2>

      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-8">
        {/* Testimonial Card */}
        <div className="col-span-12 md:col-span-8 min-h-[340px] bg-sky-900 rounded-3xl p-10 flex flex-col justify-center relative overflow-hidden text-white shadow-lg">
          {/* Background Shapes */}
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-cyan-500/20 rounded-full blur-2xl z-0"></div>
          <div className="absolute -bottom-12 -right-8 w-32 h-32 bg-blue-400/20 rotate-45 blur-xl rounded-xl z-0"></div>

          {/* Slide Number */}
          <div className="absolute top-5 right-5 text-sm text-white/60 font-semibold z-10">
            {index + 1} / {testimonials.length}
          </div>

          {/* Review Text */}
          <div className="z-10 text-center">
            <p className="text-xl md:text-2xl font-medium leading-relaxed">
              “{testimonial.review}”
            </p>

            <div className="mt-6 text-center">
              <p className="text-lg font-semibold tracking-wide font-serif">
                {testimonial.name}
              </p>
              <p className="text-sm text-white/80">{testimonial.role}</p>
            </div>
          </div>

          {/* Arrows */}
          <div className="absolute bottom-6 right-6 flex gap-3 z-10">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition"
            >
              <ChevronRight />
            </button>
          </div>
        </div>

        {/* Right Side Note */}
        <div className="col-span-12 md:col-span-4 rounded-3xl bg-sky-800 text-white p-8 flex flex-col justify-center items-center shadow-xl">
          <p className="text-center text-lg leading-relaxed font-light">
            Businesses across Pakistan trust{" "}
            <span className="font-semibold">A. H. Engineering Services</span> for
            reliable automation, instrumentation, and industrial excellence.
          </p>
          <div className="mt-6 flex items-center gap-2 text-sm text-white/80 font-medium">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="w-5 h-5 text-green-400"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M5 13l4 4L19 7"
              />
            </svg>
            <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded-full">
              Verified by A. H. Engineering Services
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
