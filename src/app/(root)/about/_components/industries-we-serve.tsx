"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import dynamic from "next/dynamic";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Flame,
  Zap,
  Droplets,
  FlaskConical,
  Wheat,
  Cpu,
  type LucideIcon,
} from "lucide-react";

// Modal + form ship in a separate chunk, loaded only on first click.
// const InquiryModal = dynamic(() => import("./IndustryInquiryModal"), {
//   ssr: false,
// });

/* ---------------------------------- Data ---------------------------------- */

type Industry = {
  id: string;
  title: string;
  image: string;
  icon: LucideIcon;
};

const INDUSTRIES: Industry[] = [
  {
    id: "oil-gas-power",
    title: "Oil, Gas & Power",
    image: "/assets/images/powerPlant.png",
    icon: Flame,
  },
  {
    id: "manufacturing",
    title: "Manufacturing",
    image: "/assets/images/manufacturingImg.png",
    icon: Zap,
  },
  {
    id: "chemicals",
    title: "Chemical Process",
    image: "/assets/images/chemicalsImg.png",
    icon: FlaskConical,
  },
  {
    id: "food-beverage",
    title: "Food & Beverage",
    image: "/assets/images/food&beverage.png",
    icon: Wheat,
  },
  {
    id: "smart-manufacturing",
    title: "Smart Manufacturing",
    image: "/assets/images/smartManufacturing.png",
    icon: Cpu,
  },
  {
    id: "distillery-textiles",
    title: "Textiles & Distillery",
    image: "/assets/images/DistilleryPlant.png",
    icon: Droplets,
  },
];

const AUTO_ADVANCE_MS = 3200;
const CARD_GAP = 16; // matches gap-4

/* -------------------------------- Component ------------------------------- */

const IndustriesWeServe: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [modalIndustry, setModalIndustry] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [inView, setInView] = useState(false);
  const [progress, setProgress] = useState({ width: 30, offset: 0 });

  /* Lock body scroll while the modal is open */
  useEffect(() => {
    if (!modalIndustry) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [modalIndustry]);

  /* Only run the timer while the slider is actually on screen */
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.25 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  /* Progress bar follows real scroll position (works for drag + swipe too) */
  const updateProgress = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;

    const max = el.scrollWidth - el.clientWidth;
    const visible = el.clientWidth / el.scrollWidth;
    const width = Math.min(1, visible) * 100;
    const ratio = max > 0 ? el.scrollLeft / max : 0;

    setProgress({ width, offset: ratio * (100 - width) });
  }, []);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [updateProgress]);

  /* One card forward / back, wrapping at either end */
  const scrollByCard = useCallback((direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;

    const card = el.firstElementChild as HTMLElement | null;
    const step = card ? card.offsetWidth + CARD_GAP : 200;
    const max = el.scrollWidth - el.clientWidth;

    if (direction === 1 && el.scrollLeft >= max - 8) {
      el.scrollTo({ left: 0, behavior: "smooth" });
    } else if (direction === -1 && el.scrollLeft <= 8) {
      el.scrollTo({ left: max, behavior: "smooth" });
    } else {
      el.scrollBy({ left: step * direction, behavior: "smooth" });
    }
  }, []);

  useEffect(() => {
    if (!inView || paused || modalIndustry) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceMotion) return;

    const id = setInterval(() => scrollByCard(1), AUTO_ADVANCE_MS);
    return () => clearInterval(id);
  }, [inView, paused, modalIndustry, scrollByCard]);

  return (
    <>
      <section ref={sectionRef} className="bg-white py-16 lg:py-20">
        <div className="customWidth mx-auto px-6 lg:px-0">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            {/* ── Left: copy ── */}
            <div className="lg:col-span-4">             
              <h2 className="text-[clamp(30px,3.4vw,44px)] font-extrabold leading-[1.08] tracking-[-0.025em] text-slate-900">
                Industry Focused.
                <br />
                Solution Driven.
              </h2>

              <p className="mt-3 max-w-sm paragraph">
                We provide specialised automation and instrumentation built
                around the conditions of your plant. Pick a sector to send us
                your requirement.
              </p>

              <button
                type="button"
                onClick={() => setModalIndustry("General Inquiry")}
                className="mt-7 inline-flex items-center gap-2 rounded-lg border border-primaryBlue/40 px-5 py-3 text-[13px] font-bold text-primaryBlue transition-colors hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
              >
                Discuss Your Requirement
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* ── Right: slider ── */}
            <div
              className="lg:col-span-8"
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocusCapture={() => setPaused(true)}
              onBlurCapture={() => setPaused(false)}
              onPointerDown={() => setPaused(true)}
            >
              <div
                ref={trackRef}
                role="region"
                aria-label="Industries we serve"
                className="flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain pb-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {INDUSTRIES.map((industry, index) => {
                  const Icon = industry.icon;

                  return (
                    <button
                      key={industry.id}
                      type="button"
                      onClick={() => setModalIndustry(industry.title)}
                      aria-label={`Send an inquiry about ${industry.title}`}
                      className="group relative h-[290px] w-[168px] flex-none snap-start overflow-hidden rounded-2xl bg-slate-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2 sm:h-[310px] sm:w-[190px]"
                    >
                      <Image
                        src={industry.image}
                        alt=""
                        fill
                        sizes="190px"
                        loading={index < 3 ? "eager" : "lazy"}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />

                      {/* Legibility gradient */}
                      <span
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/45 to-slate-950/10"
                      />

                      <span className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-3 p-4 text-center">
                        <Icon
                          className="h-6 w-6 text-sky-400 transition-transform duration-300 group-hover:-translate-y-0.5"
                          strokeWidth={1.5}
                        />
                        <span className="text-[13px] font-semibold leading-snug text-white">
                          {industry.title}
                        </span>
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Progress bar + arrows */}
              <div className="mt-6 flex items-center justify-between gap-6">
                <div
                  className="h-[3px] w-1/2 overflow-hidden rounded-full bg-slate-200"
                  role="presentation"
                >
                  <div
                    className="h-full rounded-full bg-primaryBlue transition-[margin,width] duration-200 ease-out"
                    style={{
                      width: `${progress.width}%`,
                      marginLeft: `${progress.offset}%`,
                    }}
                  />
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => scrollByCard(-1)}
                    aria-label="Previous industries"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-primaryBlue hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => scrollByCard(1)}
                    aria-label="Next industries"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 text-slate-500 transition-colors hover:border-primaryBlue hover:bg-primaryBlue hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* {modalIndustry && (
        <InquiryModal
          industry={modalIndustry}
          onClose={() => setModalIndustry(null)}
        />
      )} */}
    </>
  );
};

export default IndustriesWeServe;