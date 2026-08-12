"use client";

import React, { Suspense } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";

// ⏳ Lazy-loaded components with proper TS comments
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const ProfileSection = dynamic(() => import("./_components/profile"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const Mission = dynamic(() => import("./_components/mission"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const FeaturedProducts = dynamic(() => import("./_components/featured-products"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const WhatsappPromo = dynamic(() => import("./_components/whatsapp-channel"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const Services = dynamic(() => import("./_components/services"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const TechnologiesMarquee = dynamic(() => import("./_components/technologies"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const IndustriesWeServe = dynamic(() => import("./about/_components/industries-we-serve"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const TopClients = dynamic(() => import("./_components/clients"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const WorkingModel = dynamic(() => import("./_components/working-model"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const Testimonial = dynamic(() => import("./_components/testimonials"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const ConsultationBanner = dynamic(() => import("./about/_components/consultation"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const Faq = dynamic(() => import("./_components/faq"), { suspense: true });
// @ts-expect-error suspense option not yet typed in Next.js dynamic imports
const ContactForm = dynamic(() => import("./contact/_components/form"), { suspense: true });
// Direct import (instant)
import HeroSection from "./_components/herosection";

// 📦 FAQ Data
const faqData = [
  {
    question: "What industries do you serve with your automation solutions?",
    answer:
      "We serve industries like oil & gas, pharma, food & beverage, water treatment, power generation, and more — all tailored to your needs.",
  },
  {
    question: "Can automation reduce operational costs?",
    answer:
      "Yes — automation minimizes errors, boosts efficiency, and reduces long-term labor and energy costs.",
  },
  {
    question: "How long does system installation take?",
    answer:
      "Smaller systems take a few days; large-scale setups can take weeks, including testing and commissioning.",
  },
  {
    question: "Do you offer post-installation training?",
    answer:
      "Absolutely. We provide on-site training and manuals for smooth operation and maintenance.",
  },
  {
    question: "Is remote monitoring supported?",
    answer:
      "Yes, our systems support real-time, secure, cloud-based dashboards and mobile monitoring.",
  },
  {
    question: "What makes your company different?",
    answer:
      "We blend deep industry expertise with innovation — crafting end-to-end smart systems that scale with your business.",
  },
];

// 🌟 Animated Skeleton Loader
const SkeletonLoader = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white overflow-hidden">
      <div className="w-full max-w-6xl px-6">
        {/* Hero Skeleton */}
        <div className="animate-pulse">
          <div className="h-10 w-1/2 bg-gray-800 rounded mb-6"></div>
          <div className="h-4 w-3/4 bg-gray-800 rounded mb-3"></div>
          <div className="h-4 w-2/3 bg-gray-800 rounded mb-10"></div>

          {/* Button Placeholder */}
          <div className="flex gap-4">
            <div className="h-10 w-32 bg-gray-700 rounded-full"></div>
            <div className="h-10 w-32 bg-gray-700 rounded-full"></div>
          </div>

          {/* Featured Product Cards Skeleton */}
          <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="rounded-2xl bg-gray-900 p-4 flex flex-col gap-3 border border-gray-800"
              >
                <div className="h-40 bg-gray-800 rounded-lg"></div>
                <div className="h-4 w-3/4 bg-gray-700 rounded"></div>
                <div className="h-3 w-1/2 bg-gray-700 rounded"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Subtle shimmer bar at bottom */}
        <div className="mt-16 w-full h-1 bg-gradient-to-r from-transparent via-blue-500/30 to-transparent animate-[shimmer_1.5s_infinite]" />
      </div>

      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
};

// 🏠 Main Page
export default function Home() {
  return (
    <>
      {/* Hero loads instantly */}
      <HeroSection />

      {/* Lazy load other sections with Skeleton fallback */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <Suspense fallback={<SkeletonLoader />}>
          <Services />
          <ProfileSection />
          <IndustriesWeServe />
          <Mission />
          <TopClients />
          <FeaturedProducts />
          <WhatsappPromo />
          <TechnologiesMarquee />
          <WorkingModel />
          <Testimonial />
          <ConsultationBanner title="WE'RE HERE FOR YOU" subtitle="" backgroundColor={true} />
          <Faq data={faqData} />
          <ContactForm />
        </Suspense>
      </motion.div>
    </>
  );
}
