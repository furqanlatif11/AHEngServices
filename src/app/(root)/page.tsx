"use client";

import React, { Suspense } from "react";
import { Metadata } from "next";
import dynamic from "next/dynamic";
import HeroSection from "./_components/herosection";

// ✅ Lazy imports with suspense (and TS ignore for unsupported prop)
// @ts-expect-error -- suspense is valid in Next.js but not typed yet
const ProfileSection = dynamic(() => import("./_components/profile"), { suspense: true });
// @ts-expect-error
const Mission = dynamic(() => import("./_components/mission"), { suspense: true });
// @ts-expect-error
const FeaturedProducts = dynamic(() => import("./_components/featured-product"), { suspense: true });
// @ts-expect-error
const Services = dynamic(() => import("./_components/services"), { suspense: true });
// @ts-expect-error
const TechnologiesMarquee = dynamic(() => import("./_components/technologies"), { suspense: true });
// @ts-expect-error
const IndustriesWeServe = dynamic(() => import("./about/_components/industries-we-serve"), { suspense: true });
// @ts-expect-error
const TopClients = dynamic(() => import("./_components/clients"), { suspense: true });
// @ts-expect-error
const WorkingModel = dynamic(() => import("./_components/working-model"), { suspense: true });
// @ts-expect-error
const Testimonial = dynamic(() => import("./_components/testimonials"), { suspense: true });
// @ts-expect-error
const ConsultationBanner = dynamic(() => import("./about/_components/consultation"), { suspense: true });
// @ts-expect-error
const Faq = dynamic(() => import("./_components/faq"), { suspense: true });
// @ts-expect-error
const ContactForm = dynamic(() => import("./contact/_components/form"), { suspense: true });


// ✅ SEO Metadata


// ✅ FAQ Data
const faqData = [
  {
    question: "What industries do you serve with your automation solutions?",
    answer:
      "We serve a wide range of industries including oil & gas, pharmaceuticals, food & beverage, water treatment, power generation, and manufacturing. Our solutions are always customized to meet specific industry requirements.",
  },
  {
    question: "Can automation really reduce operational costs?",
    answer:
      "Absolutely! By automating repetitive and manual processes, companies can significantly reduce errors, improve efficiency, and cut labor and energy costs over time.",
  },
  {
    question: "How long does it take to install a complete automation system?",
    answer:
      "The installation time depends on the size and complexity of the project. A basic system may take a few days, while a large-scale industrial setup can take several weeks, including testing and commissioning.",
  },
  {
    question: "Do you offer training for our staff after installation?",
    answer:
      "Yes, we provide hands-on training sessions and user manuals to ensure your team is fully comfortable operating and maintaining the installed systems.",
  },
  {
    question: "Is remote monitoring and control possible with your systems?",
    answer:
      "Yes, our modern automation systems support remote access, real-time monitoring, and control through secure cloud-based dashboards or dedicated mobile apps.",
  },
  {
    question:
      "What makes your company different from other automation service providers?",
    answer:
      "We combine deep industry expertise with a passion for innovation. Our team doesn’t just install systems — we craft end-to-end smart solutions that grow with your business.",
  },
];

// ✅ Home Component
export default function Home() {
  return (
    <>
      {/* Instantly visible hero section */}
      <HeroSection />

      {/* Lazy-load everything else */}
      <Suspense
        fallback={
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <span className="animate-pulse text-sm">
              Loading content...
            </span>
          </div>
        }
      >
        <ProfileSection />
        <Mission />
        <FeaturedProducts />
        <Services />
        <TechnologiesMarquee />
        <IndustriesWeServe />
        <TopClients />
        <WorkingModel />
        <Testimonial />
        <ConsultationBanner
          title="WE'RE HERE FOR YOU"
          subtitle=""
          backgroundColor={true}
        />
        <Faq data={faqData} />
        <ContactForm />
      </Suspense>
    </>
  );
}
