"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import {
  Users,
  Award,
  Clock,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

type Stat = {
  icon: LucideIcon;
  value: number;
  suffix: string;
  label: string;
};

const stats: Stat[] = [
  {
    icon: Clock,
    value: 25,
    suffix: "+",
    label: "Years of Experience",
  },
  {
    icon: Award,
    value: 1200,
    suffix: "+",
    label: "Projects Commissioned",
  },
  {
    icon: Users,
    value: 100,
    suffix: "+",
    label: "Industrial Clients",
  },
  {
    icon: ShieldCheck,
    value: 3000,
    suffix: "+",
    label: "Systems Stabilized",
  },
];

/* -------------------------------- Count Up -------------------------------- */

const CountUp = ({
  end,
  suffix,
  start,
  duration = 1600,
}: {
  end: number;
  suffix: string;
  start: boolean;
  duration?: number;
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!start) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (reduceMotion) {
      setCount(end);
      return;
    }

    let frame = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);

      // Smooth ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setCount(Math.round(end * eased));

      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(frame);
  }, [start, end, duration]);

  return (
    <span className="block text-[2.75rem] font-light leading-none tracking-[-0.045em] text-white sm:text-[3.25rem] lg:text-[3.5rem]">
      {count.toLocaleString()}
      <span className="text-sky-300/90">{suffix}</span>
    </span>
  );
};

/* ------------------------------ Stats Section ------------------------------ */

const ProfileSection = () => {
  const ref = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 },
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white py-16 sm:py-20 lg:py-24">
      <div className="customWidth mx-auto px-6 lg:px-0">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={visible ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative isolate overflow-hidden rounded-[1.75rem] shadow-2xl shadow-slate-900/25 ring-1 ring-white/10"
        >
          {/* Background image */}
          <Image
            src="/assets/images/profile_bg.svg"
            alt=""
            aria-hidden="true"
            fill
            sizes="(max-width: 1024px) 100vw, 1200px"
            className="-z-10 object-cover object-center"
          />

          {/* Readability scrim — keeps the wave visible but the type crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[#03101F]/20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 "
          />

          {/* Fine technical grid */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 opacity-1"
          />

          {/* Hairline highlight along the top edge */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-300/50 to-transparent"
          />

          <div className="grid grid-cols-1 gap-y-12 px-8 py-14 sm:grid-cols-2 sm:gap-y-14 sm:px-10 sm:py-8 lg:grid-cols-4 lg:gap-y-0 lg:px-12 lg:py-10">
            {stats.map((stat, index) => {
              const Icon = stat.icon;

              return (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 16 }}
                  animate={visible ? { opacity: 1, y: 0 } : undefined}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.09,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="group relative flex flex-col items-center px-2 text-center sm:px-6 lg:px-4"
                >
                  {/* Vertical divider — sm: between columns, lg: between all four */}
                  <span
                    aria-hidden="true"
                    className={[
                      "pointer-events-none absolute left-0 top-1/2 hidden h-24 w-px -translate-y-1/2",
                      "bg-gradient-to-b from-transparent via-white/20 to-transparent",
                      index % 2 === 1 ? "sm:block" : "",
                      index > 0 ? "lg:block" : "lg:hidden",
                    ].join(" ")}
                  />

                  {/* Icon */}
                  <span className="mb-7 flex h-14 w-14 items-center justify-center rounded-full border border-sky-300/25 bg-white/[0.04] text-sky-200 backdrop-blur-sm transition-all duration-500 group-hover:border-sky-300/50 group-hover:bg-sky-400/10">
                    <Icon className="h-6 w-6" strokeWidth={1.25} />
                  </span>

                  <CountUp
                    end={stat.value}
                    suffix={stat.suffix}
                    start={visible}
                  />

                  <p className="mt-4 text-[11px] font-medium uppercase tracking-[0.22em] text-slate-300/85">
                    {stat.label}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ProfileSection;
