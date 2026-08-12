"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  ArrowRight,
  Wrench,
  ClipboardCheck,
  CircuitBoard,
  Gauge,
  LayoutPanelTop,
  LifeBuoy,
  Sparkles,
  type LucideIcon,
} from "lucide-react";

// Define TypeScript type for services
type Service = {
  title: string;
  icon: LucideIcon;
  description: string;
  link: string;
};

const services: Service[] = [
  {
    title: "System Installation",
    icon: Wrench,
    description:
      "Installed with proper loop integrity, grounding and industrial safety standards.",
    link: "/service/installation",
  },
  {
    title: "Commissioning & Startup",
    icon: ClipboardCheck,
    description:
      "Loop checking, interlock verification and alarm testing before going live.",
    link: "/service/commissioning",
  },
  {
    title: "PLC & SCADA Systems",
    icon: CircuitBoard,
    description:
      "Control logic engineered to avoid false trips and unsafe operating states.",
    link: "/service/plc-programming",
  },
  {
    title: "Instruments & Systems",
    icon: Gauge,
    description:
      "Instruments selected for real temperature, vibration and plant conditions.",
    link: "/products",
  },
  {
    title: "Panel Design & Fabrication",
    icon: LayoutPanelTop,
    description:
      "Custom control panels built to international standards for all industries.",
    link: "/service/panel-design",
  },
  {
    title: "Maintenance & Support",
    icon: LifeBuoy,
    description:
      "Reliable after-sales support and maintenance for uninterrupted operations.",
    link: "/service/maintenance",
  },
];

const Services: React.FC = () => {
  return (
    <section className="py-16 md:py-20 bg-[#F7F9FC]">
      <div className="customWidth mx-auto px-6 lg:px-0">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 text-primaryBlue"
        >
          <span className="text-xs font-semibold tracking-[0.18em] uppercase bg-blue-50 px-4 py-1 rounded-full">
            What We Do
          </span>
        </motion.div>

        {/* Header: heading left, intro right */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.05 }}
          viewport={{ once: true }}
          className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end"
        >
          <h2 className="lg:col-span-7 sectionHeading font-bold  leading-tight">
            Complete Engineering Solutions
            <br className="hidden sm:block" /> Under One Roof
          </h2>

          <p className="lg:col-span-5 paragraph leading-relaxed lg:pb-2">
            We provide comprehensive solutions that cover every stage of your
            project lifecycle — with quality, safety and reliability at the
            core.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-10 md:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          {services.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>

        {/* View All */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-10 flex justify-center"
        >
          <Link
            href="/services"
            className="group inline-flex items-center gap-3 rounded-full border border-primaryBlue/30 bg-white px-6 py-3 text-sm font-medium text-primaryBlue shadow-sm transition hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
          >
            View All Services
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

// Service Card Component
const ServiceCard: React.FC<{ service: Service; index: number }> = ({
  service,
  index,
}) => {
  const Icon = service.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="h-full"
    >
      <Link
        href={service.link}
        className="group relative flex h-full flex-col items-center rounded-2xl border border-gray-200 bg-white px-5 py-8 text-center transition duration-300 hover:-translate-y-1 hover:border-primaryBlue/40 hover:shadow-lg hover:shadow-primaryBlue/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
      >
        {/* Icon */}
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-primaryBlue/10 text-primaryBlue transition-colors duration-300 group-hover:bg-primaryBlue group-hover:text-white">
          <Icon className="h-7 w-7" strokeWidth={1.6} />
        </span>

        {/* Title */}
        <h3 className="mt-6 text-lg font-semibold text-gray-900 leading-snug">
          {service.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-xs leading-relaxed text-gray-500">
          {service.description}
        </p>

        {/* Arrow */}
        <span className="mt-auto pt-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full border border-primaryBlue/30 text-primaryBlue transition-colors duration-300 group-hover:bg-primaryBlue group-hover:text-white">
            <ArrowRight className="h-4 w-4" />
          </span>
        </span>
      </Link>
    </motion.div>
  );
};

export default Services;
