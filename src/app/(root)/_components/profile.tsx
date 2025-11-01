"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion, useAnimation } from "framer-motion";
import ButtonLink from "@/app/_components/ui/button";

// Stats Data
const stats = [
  { title: "Clients Served", value: 100, suffix: "+", icon: "" },
  { title: "Projects Completed", value: 1200, suffix: "+", icon: "" },
  { title: "Years of Serving", value: 25, suffix: "+", icon: "" },
  { title: "Stock Inventory", value: 3000, suffix: "+", icon: "" },
];

// Animation Variants
const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.2, duration: 0.6, ease: "easeOut" },
  }),
};

const ProfileSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          controls.start("visible");
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [controls]);

  return (
    <motion.section
      ref={ref}
      className="relative bg-secondaryBlue py-12 md:py-20 overflow-hidden"
      initial="hidden"
      animate={controls}
    >
      <div className="customWidth px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        {/* Left Side */}
        <div className="text-center md:text-left flex flex-col justify-center">
          <h2 className="sectionHeading font-light text-primaryBlue mb-4">
            Simplifying Automation{" "}
            <span className="font-normal text-gray-700">& Industrial Solutions</span>
          </h2>

          <motion.p
            variants={textVariants}
            custom={1}
            className="mt-5 text-gray-700 leading-relaxed text-base md:text-lg max-w-xl mx-auto md:mx-0"
          >
            A. H. Engineering Services delivers cutting-edge automation and
            industrial solutions that drive efficiency, reliability, and
            innovation. Our expert team specializes in designing systems that
            enhance safety, optimize operations, and boost productivity.
          </motion.p>

          <motion.p
            variants={textVariants}
            custom={2}
            className="mt-4 text-gray-700 leading-relaxed text-base md:text-lg max-w-xl mx-auto md:mx-0"
          >
            From process automation to smart manufacturing, we provide
            customized services across oil & gas, power, and process industries
            — ensuring performance, cost-efficiency, and long-term reliability.
          </motion.p>

          <motion.div
            variants={textVariants}
            custom={3}
            className="mt-6 flex justify-center md:justify-start"
          >
            <ButtonLink label="Know More" link="/about" variant="outline" />
          </motion.div>
        </div>

        {/* Right Side - Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="bg-primaryBlue rounded-2xl p-6 md:p-10 flex justify-center items-center"
        >
          <div className="grid grid-cols-2 gap-6 md:gap-10 w-full max-w-md">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isVisible ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="flex flex-col items-center justify-center bg-white/10 backdrop-blur-lg rounded-xl py-6 md:py-8 shadow-md border border-white/20"
              >
                <h3 className="text-4xl md:text-5xl font-bold text-white tracking-tight">
                  {isVisible ? (
                    <CountUp
                      end={stat.value}
                      suffix={stat.suffix}
                      duration={3}
                    />
                  ) : (
                    "0"
                  )}
                </h3>
                <p className="text-white mt-2 text-center text-sm md:text-base font-medium">
                  {stat.title}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

// Smooth Counting Animation
const CountUp: React.FC<{ end: number; suffix: string; duration: number }> = ({
  end,
  suffix,
  duration,
}) => {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const step = end / (duration * 60);
    const interval = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(interval);
      } else setCount(Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(interval);
  }, [end, duration]);

  return (
    <motion.span
      key={count}
      initial={{ scale: 1 }}
      animate={{ scale: [1, 1.05, 1] }}
      transition={{ duration: 0.4 }}
    >
      {count}
      {suffix}
    </motion.span>
  );
};

export default ProfileSection;
