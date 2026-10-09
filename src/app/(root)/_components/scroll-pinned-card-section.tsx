"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useMotionValueEvent,
  useTransform,
} from "framer-motion";
import { ArrowDown, ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { useCallback, useEffect, useRef, useState } from "react";

type ScrollPinnedCardSectionProps = {
  id: string;
  eyebrow: string;
  title: string;
  accent: string;
  description: string;
  children: ReactNode;
  className?: string;
};

export default function ScrollPinnedCardSection({
  id,
  eyebrow,
  title,
  accent,
  description,
  children,
  className = "",
}: ScrollPinnedCardSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [distance, setDistance] = useState(0);
  const [progress, setProgress] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distance]);

  const measureDistance = useCallback(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    setDistance(Math.max(0, track.scrollWidth - viewport.clientWidth));
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const observer = new ResizeObserver(measureDistance);
    observer.observe(viewport);
    observer.observe(track);
    measureDistance();

    return () => observer.disconnect();
  }, [measureDistance]);

  const progressScale = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  useMotionValueEvent(scrollYProgress, "change", (value) => {
    setProgress(Math.round(value * 100));
  });

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative ${className}`}
      style={
        prefersReducedMotion
          ? undefined
          : { height: `calc(100svh + ${distance}px)` }
      }
    >
      <div
        className={
          prefersReducedMotion
            ? "py-16 sm:py-20"
            : "sticky top-0 flex h-svh flex-col justify-center overflow-hidden py-10 sm:py-12"
        }
      >
        <div className="customWidth mx-auto w-full px-5 sm:px-8 lg:px-0">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end sm:gap-8">
            <div className="max-w-3xl">
              <p className="inline-flex rounded-full bg-blue-50 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primaryBlue">
                {eyebrow}
              </p>
              <h2
                id={`${id}-heading`}
                className="sectionHeading mt-3"
              >
                {title} <span className="sectionHeadingAccent">{accent}</span>
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
                {description}
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-2 text-xs font-medium text-slate-500">
              {prefersReducedMotion ? (
                <>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  Swipe to explore
                </>
              ) : (
                <>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                  Keep scrolling to explore
                </>
              )}
            </div>
          </div>
        </div>

        <div
          ref={viewportRef}
          className={`relative left-1/2 mt-8 -translate-x-1/2 ${
            prefersReducedMotion
              ? "overflow-x-auto overscroll-x-contain pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              : "overflow-hidden"
          }`}
          style={{ width: "calc(100vw - (100vw - 100%))" }}
        >
          <motion.div
            ref={trackRef}
            className="flex w-max gap-4 px-5 sm:gap-5 sm:px-8 lg:px-10"
            style={prefersReducedMotion ? undefined : { x }}
          >
            {children}
          </motion.div>
        </div>

        <div className="customWidth mx-auto w-full px-5 sm:px-8 lg:px-0">
          {!prefersReducedMotion && (
            <div className="mt-6 flex items-center gap-4">
              <div
                className="h-1 flex-1 overflow-hidden rounded-full bg-slate-200"
                role="presentation"
              >
                <motion.div
                  className="h-full origin-left rounded-full bg-primaryBlue"
                  style={{ scaleX: progressScale }}
                />
              </div>
              <span className="min-w-10 text-right font-mono text-xs tabular-nums text-slate-500">
                {progress}%
              </span>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
