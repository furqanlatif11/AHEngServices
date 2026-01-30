"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { Users, Award, Clock, ShieldAlert } from "lucide-react";
import ButtonLink from "@/app/_components/ui/button";

const stats = [
  {
    icon: Users,
    label: "Industrial Clients Supported",
    value: 100,
    suffix: "+",
  },
  {
    icon: Award,
    label: "Automation Projects Commissioned",
    value: 1200,
    suffix: "+",
  },
  {
    icon: Clock,
    label: "Years in Live Plant Environments",
    value: 25,
    suffix: "",
  },
  {
    icon: ShieldAlert,
    label: "Critical Systems Stabilized",
    value: 3000,
    suffix: "+",
  },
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
      {count}
      {suffix}
    </span>
  );
};

const ProfileSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => e.isIntersecting && setVisible(true),
      { threshold: 0.3 },
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  return (
    <section ref={ref} className="bg-white py-24">
      <div className="customWidth mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-[2.2fr_1fr] gap-16 items-start">
          {/* LEFT – ENGINEERING NARRATIVE */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={visible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-medium text-primaryBlue uppercase tracking-wide">
              Engineering-Led Automation
            </span>

            <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
              Built for Plants Where
              <span className="block text-primaryBlue">
                Downtime Is Not an Option
              </span>
            </h2>

            <p className="mt-6 text-lg text-gray-600 max-w-2xl leading-relaxed">
              We work inside live industrial environments — where pressure,
              temperature, safety, and production continuity matter every
              second. Our role is not just to supply systems, but to ensure your
              plant operates reliably, safely, and predictably.
            </p>

            {/* Risk-focused capability list */}
            <ul className="mt-8 space-y-4 text-gray-600">
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 mt-2 bg-primaryBlue rounded-full" />
                Designing PLC & SCADA systems that prevent false trips and
                unplanned shutdowns
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 mt-2 bg-primaryBlue rounded-full" />
                Selecting and commissioning instruments proven in
                high-temperature, high-vibration industrial conditions
              </li>
              <li className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 mt-2 bg-primaryBlue rounded-full" />
                Supporting systems across their lifecycle — from commissioning
                to troubleshooting and upgrades
              </li>
            </ul>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6">
              <ButtonLink
                label="Discuss Your Plant Challenges"
                link="/contact"
                variant="solid"
              />
              <ButtonLink label="How We Work" link="/about" variant="outline" />
            </div>
          </motion.div>

          {/* RIGHT – TRUST & EXPERIENCE RAIL */}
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
                    <div className="text-sm text-gray-500 mt-1">{s.label}</div>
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
