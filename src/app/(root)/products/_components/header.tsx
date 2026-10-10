"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, Factory } from "lucide-react";

const CATEGORY_HEADINGS: Record<string, { title: string; description: string }> = {
  "control-valves": {
    title: "Industrial Control Valves",
    description: "Explore control valves for accurate flow regulation and dependable process control in industrial applications.",
  },
  controllers: {
    title: "Industrial Controllers",
    description: "Browse controllers for process monitoring, equipment control, and industrial automation systems.",
  },
  "flow-meters": {
    title: "Industrial Flow Meters",
    description: "Find flow measurement solutions for industrial processes, utilities, and plant monitoring.",
  },
  gauges: {
    title: "Industrial Pressure and Temperature Gauges",
    description: "Browse pressure, temperature, vacuum, and compound gauges for industrial measurement applications.",
  },
  "indicators-&-controllers": {
    title: "Industrial Indicators and Controllers",
    description: "Explore process indicators and controllers for measurement display and industrial control.",
  },
  indicators: {
    title: "Industrial Process Indicators",
    description: "Find process indicators for clear, reliable display of industrial measurements.",
  },
  "level-sensors": {
    title: "Industrial Level Sensors",
    description: "Browse level sensors for tank measurement, inventory monitoring, and process applications.",
  },
  positioners: {
    title: "Industrial Valve Positioners",
    description: "Explore valve positioners for responsive and reliable control valve operation.",
  },
  "pressure-switches": {
    title: "Industrial Pressure Switches",
    description: "Find pressure switches for process monitoring, equipment control, and industrial protection.",
  },
  "rtds-&-thermocouples": {
    title: "Industrial RTDs and Thermocouples",
    description: "Browse RTDs and thermocouples for dependable industrial temperature measurement.",
  },
  rtds: {
    title: "Industrial RTD Temperature Sensors",
    description: "Explore RTD sensors for accurate temperature measurement in industrial processes.",
  },
  "signal-converters": {
    title: "Industrial Signal Converters",
    description: "Browse signal converters for instrumentation interfaces and industrial control systems.",
  },
  "temperature-sensors": {
    title: "Industrial Temperature Sensors",
    description: "Find temperature sensors for monitoring and controlling industrial processes.",
  },
  thermocouples: {
    title: "Industrial Thermocouples",
    description: "Explore thermocouples for industrial temperature measurement across process applications.",
  },
  transmitters: {
    title: "Industrial Pressure and Process Transmitters",
    description: "Browse transmitters for reliable pressure and process measurement in industrial systems.",
  },
  valves: {
    title: "Industrial Control and Isolation Valves",
    description: "Explore industrial valves for flow regulation, isolation, and process control.",
  },
};

export default function InstallationServicePage() {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);
  const slug = segments[segments.length - 1] ?? "";
  const heading = CATEGORY_HEADINGS[slug] ?? {
    title: "Industrial Automation Products",
    description:
      "Explore instrumentation and automation products for industrial processes, control systems, and plant operations.",
  };

  return (
    <header className="relative isolate overflow-hidden bg-[#071b31] text-white">
      <div className="absolute inset-0 -z-10">
        <Image
          src="/assets/images/ProductHeader.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#071b31] via-[#071b31]/95 to-[#0c3152]/75" />
      </div>
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[1fr_auto] lg:px-10 lg:py-20">
        <div className="max-w-3xl">
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
            <Factory size={14} aria-hidden="true" />
            Industrial instrumentation
          </p>
          <h1 className="text-3xl font-semibold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
            {heading.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg">
            {heading.description}
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href="#category-products"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-sky-400 px-5 py-3 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
            >
              Browse this category
              <ArrowRight size={16} aria-hidden="true" />
            </a>
            <Link
              href="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-white/25 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Talk to an engineer
            </Link>
          </div>
        </div>

        <div className="hidden min-w-64 rounded-2xl border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm lg:block">
          <p className="text-sm font-semibold text-white">
            Support from selection to supply
          </p>
          <ul className="mt-4 space-y-3 text-sm text-slate-300">
            {[
              "Application-focused product guidance",
              "Quotation and availability support",
              "Help matching technical requirements",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <Check
                  size={16}
                  className="mt-0.5 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </header>
  );
}
