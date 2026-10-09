"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CircuitBoard,
  Gauge,
  MoveUpRight,
  Waypoints,
} from "lucide-react";
import ConsultationModal from "../../_components/consultation-modal";

interface ConsultationBannerProps {
  title: string;
  subtitle: string;
  btnText?: string;
  backgroundColor?: boolean;
}

const CONSULTATION_AREAS = [
  { icon: CircuitBoard, label: "Automation" },
  { icon: Gauge, label: "Instrumentation" },
  { icon: Waypoints, label: "System integration" },
];

const ConsultationBanner: React.FC<ConsultationBannerProps> = ({
  title,
  subtitle,
  backgroundColor = false,
  btnText = "Book a Free Consultation",
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const description =
    subtitle ||
    "Tell us what you’re working on. Our engineering team will help you identify a practical next step for your plant or project.";

  return (
    <motion.section
      aria-label="Consultation"
      initial={false}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`sectionSpacing px-5 sm:px-8 ${
        backgroundColor ? "bg-white" : "bg-slate-50"
      }`}
    >
      <div
        className={`relative isolate mx-auto max-w-7xl overflow-hidden rounded-[1.75rem] border ${
          backgroundColor
            ? "border-[#153F78] bg-[linear-gradient(118deg,#0B1F3A_0%,#123B70_56%,#1456A0_100%)] text-white shadow-[0_28px_80px_-36px_rgba(11,31,58,0.6)]"
            : "border-slate-200 bg-white text-slate-900 shadow-sm"
        }`}
      >
        {backgroundColor && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -z-10 opacity-[0.18] [background-image:linear-gradient(rgba(191,219,254,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(191,219,254,0.15)_1px,transparent_1px)] [background-size:40px_40px] [mask-image:linear-gradient(90deg,black,transparent_85%)]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-28 -top-44 -z-10 h-[34rem] w-[34rem] rounded-full bg-blue-400/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-52 left-1/4 -z-10 h-96 w-96 rounded-full bg-indigo-400/15 blur-3xl"
            />
          </>
        )}

        <div className="grid gap-10 px-6 py-9 sm:px-10 sm:py-12 lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-14 lg:py-14">
          <div className="relative z-10 lg:col-span-7">
            <p
              className={`inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] ${
                backgroundColor ? "text-blue-200" : "text-primaryBlue"
              }`}
            >
              <span
                className={`h-2 w-2 rounded-full ${
                  backgroundColor ? "bg-blue-300" : "bg-primaryBlue"
                }`}
                aria-hidden="true"
              />
              Engineering support for your next step
            </p>

            <h2
              className={`mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-[2.75rem] ${
                backgroundColor ? "text-white" : "text-slate-950"
              }`}
            >
              {title}
            </h2>

            <p
              className={`mt-4 max-w-2xl text-sm leading-7 sm:text-base ${
                backgroundColor ? "text-blue-100/90" : "text-slate-600"
              }`}
            >
              {description}
            </p>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className={`group mt-7 inline-flex min-h-12 items-center justify-center gap-3 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ${
                backgroundColor
                  ? "bg-primaryBlue text-white shadow-lg shadow-blue-950/30 hover:-translate-y-0.5 hover:bg-blue-500 focus-visible:ring-blue-300 focus-visible:ring-offset-blue-900"
                  : "bg-primaryBlue text-white shadow-md shadow-blue-900/15 hover:-translate-y-0.5 hover:bg-blue-800 focus-visible:ring-primaryBlue focus-visible:ring-offset-white"
              }`}
            >
              {btnText}
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </button>
          </div>

          {backgroundColor && (
            <div className="relative hidden min-h-64 items-center justify-center lg:col-span-5 lg:flex">
              <div
                aria-hidden="true"
                className="absolute h-64 w-64 rounded-full border border-blue-100/10"
              />
              <div
                aria-hidden="true"
                className="absolute h-48 w-48 rounded-full border border-blue-100/15"
              />
              <div
                aria-hidden="true"
                className="absolute h-32 w-32 rounded-full border border-blue-100/20"
              />

              <div className="relative flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-100/25 bg-blue-300/15 text-blue-100 shadow-[0_0_70px_rgba(59,130,246,0.2)] backdrop-blur-sm">
                <CircuitBoard className="h-11 w-11" strokeWidth={1.35} />
                <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full border border-white/20 bg-blue-200 text-blue-950 shadow-lg">
                  <MoveUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </div>

              <div className="absolute right-0 top-3 flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.08] px-3 py-2 text-xs font-medium text-blue-50 backdrop-blur-md">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-300" />
                Built around your process
              </div>
              <div className="absolute bottom-2 left-0 rounded-2xl border border-white/15 bg-white/[0.08] p-3 backdrop-blur-md">
                <p className="mb-2 text-[9px] font-semibold uppercase tracking-[0.16em] text-blue-200">
                  Areas we support
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {CONSULTATION_AREAS.map(({ icon: Icon, label }) => (
                    <span
                      key={label}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.08] px-2 py-1.5 text-[10px] font-medium text-white"
                    >
                      <Icon className="h-3 w-3 text-blue-200" aria-hidden="true" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <ConsultationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />
    </motion.section>
  );
};

export default ConsultationBanner;
