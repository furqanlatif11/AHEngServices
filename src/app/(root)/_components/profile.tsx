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
    desc: "Across mills, plants & depots",
  },
  {
    icon: Award,
    label: "Automation Projects",
    value: 1200,
    suffix: "+",
    desc: "Successfully commissioned",
  },
  {
    icon: Clock,
    label: "Years Experience",
    value: 25,
    suffix: "",
    desc: "In live plant environments",
  },
  {
    icon: ShieldAlert,
    label: "Critical Systems Stabilized",
    value: 3000,
    suffix: "+",
    desc: "Downtime prevented",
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
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(i);
  }, [end]);

  return (
    <span className="text-4xl lg:text-5xl ">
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
    <section ref={ref} className="py-24 bg-white">
      <div className="w-full px-6 lg:px-12 text-center">
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-sm font-medium text-primaryBlue uppercase tracking-wide">
            Engineering-Led Automation
          </span>

          <h2 className="mt-4 text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Built for Plants Where{" "}
            <span className="text-primaryBlue">Downtime Is Not an Option</span>
          </h2>

          <p className="mt-6 text-lg text-gray-600 leading-relaxed">
            We operate inside critical industrial environments — ensuring
            systems run reliably, safely, and without interruption. From
            automation to instrumentation, we deliver performance where it
            matters most.
          </p>
        </motion.div>

        {/* STATS SECTION */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-10 bg-blue-50 rounded-3xl p-4 lg:p-4"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => {
              const Icon = s.icon;
              const isActive = i === 0;

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  animate={visible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                  className={`rounded-2xl p-6 text-left transition-all ${
                    isActive
                      ? "bg-primaryBlue text-white shadow-lg"
                      : " text-gray-900"
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                      isActive ? "bg-white/20" : "bg-primaryBlue/10"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isActive ? "text-white" : "text-primaryBlue"
                      }`}
                    />
                  </div>

                  <div
                    className={`${isActive ? "text-white" : "text-gray-900"}`}
                  >
                    <CountUp end={s.value} suffix={s.suffix} />
                  </div>

                  <h3
                    className={`mt-2 text-xl font-semibold ${
                      isActive ? "text-white" : "text-gray-800"
                    }`}
                  >
                    {s.label}
                  </h3>

                  <p
                    className={`mt-1 text-base ${
                      isActive ? "text-white/80" : "text-gray-500"
                    }`}
                  >
                    {s.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={visible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <ButtonLink
            label="Discuss Your Plant Challenges"
            link="/contact"
            variant="solid"
          />

          <ButtonLink
            label="View Our Projects"
            link="/projects"
            variant="outline"
          />
        </motion.div>
      </div>
    </section>
  );
};

export default ProfileSection;
