"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Users, Award, Clock, TrendingUp } from "lucide-react";
import ButtonLink from "@/app/_components/ui/button";

const stats = [
  { icon: Users, label: "Clients Served", value: 100, suffix: "+" },
  { icon: Award, label: "Projects Delivered", value: 1200, suffix: "+" },
  { icon: Clock, label: "Years of Experience", value: 25, suffix: "" },
  { icon: TrendingUp, label: "Instruments in Stock", value: 3000, suffix: "+" },
];

const CountUp = ({ end, suffix }: { end: number; suffix: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const step = end / 120;
    const i = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(i);
      } else setCount(Math.floor(start));
    }, 16);
    return () => clearInterval(i);
  }, [end]);

  return (
    <span className="text-3xl font-semibold text-gray-900">
      {count}{suffix}
    </span>
  );
};

const ProfileSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.3 }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white py-24">
      <div className="customWidth mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[2.2fr_1fr] gap-16 items-start">

          {/* LEFT – CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primaryBlue uppercase tracking-wide">
              About Our Company
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Engineering Reliable Automation
              <span className="block text-primaryBlue">
                for Industrial Performance
              </span>
            </h2>

            <p className="mt-6 text-lg text-gray-600 max-w-2xl leading-relaxed">
              We design and support industrial automation and instrumentation
              systems that improve operational efficiency, safety, and long-term
              reliability across manufacturing environments.
            </p>

            {/* Capability list */}
            <ul className="mt-8 space-y-3 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 mt-2 bg-primaryBlue rounded-full" />
                PLC, SCADA & control system engineering
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 mt-2 bg-primaryBlue rounded-full" />
                Industrial instrumentation supply & commissioning
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 mt-2 bg-primaryBlue rounded-full" />
                System upgrades, diagnostics & lifecycle support
              </li>
            </ul>

            <div className="mt-10 flex gap-4">
              <ButtonLink label="Learn More" link="/about" variant="solid" />
              <ButtonLink label="Contact Us" link="/contact" variant="outline" />
            </div>
          </motion.div>

          {/* RIGHT – STATS RAIL */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="relative border-l border-gray-200 pl-8 space-y-8"
          >
            {stats.map((s, i) => {
              const Icon = s.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: 20 }}
                  animate={visible ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.1 }}
                  className="flex items-start gap-4"
                >
                  <div className="w-10 h-10 rounded-lg bg-primaryBlue/10 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primaryBlue" />
                  </div>

                  <div>
                    <CountUp end={s.value} suffix={s.suffix} />
                    <div className="text-sm text-gray-500 mt-1">
                      {s.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ProfileSection;
