"use client";

import Image from "next/image";
import ScrollPinnedCardSection from "./scroll-pinned-card-section";

const TECHNOLOGIES = [
  {
    name: "Siemens",
    logo: "/assets/images/siemens.svg",
    focus: "Automation & control",
  },
  {
    name: "Yokogawa",
    logo: "/assets/images/yokogaw.svg",
    focus: "Process instrumentation",
  },
  {
    name: "Honeywell",
    logo: "/assets/images/honeywell.svg",
    focus: "Industrial automation",
  },
  {
    name: "Emerson",
    logo: "/assets/images/emerson.svg",
    focus: "Process systems",
  },
  {
    name: "ABB",
    logo: "/assets/images/abb.svg",
    focus: "Electrification & control",
  },
  {
    name: "WIKA",
    logo: "/assets/images/wika.svg",
    focus: "Measurement technology",
  },
  {
    name: "YTC",
    logo: "/assets/images/ytc.svg",
    focus: "Valve control equipment",
  },
];

export default function TechnologiesMarquee() {
  return (
    <ScrollPinnedCardSection
      id="technologies"
      eyebrow="Technology partners"
      title="Proven technologies."
      accent="Integrated with care."
      description="We work with established automation and instrumentation technologies to build systems that suit each plant and its operating needs."
      className="bg-[#F7F9FC]"
    >
      {TECHNOLOGIES.map((technology) => (
        <article
          key={technology.name}
          className="flex w-[248px] flex-none flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-primaryBlue/30 hover:shadow-lg sm:w-[280px]"
        >
          <div className="flex h-40 items-center justify-center border-b border-slate-100 bg-white px-7 py-6 sm:h-44">
            <Image
              src={technology.logo}
              alt={`${technology.name} logo`}
              width={200}
              height={80}
              sizes="280px"
              className="h-16 w-full object-contain"
            />
          </div>
          <div className="flex min-h-[88px] flex-col justify-center px-5 py-4">
            <h3 className="text-sm font-semibold text-slate-900">
              {technology.name}
            </h3>
            <p className="mt-1 text-xs text-slate-500">{technology.focus}</p>
          </div>
        </article>
      ))}
    </ScrollPinnedCardSection>
  );
}
