"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Award, Users, Clock, TrendingUp, ArrowRight, Phone } from "lucide-react";
import ButtonLink from '@/app/_components/ui/button';

// Realistic Stats Data
const stats = [
  { 
    icon: Users,
    label: "Clients Served", 
    value: 100, 
    suffix: "+",
    description: "Trusted industrial partners"
  },
  { 
    icon: Award,
    label: "Projects", 
    value: 1200, 
    suffix: "+",
    description: "Projects completed successfully"
  },
  { 
    icon: Clock,
    label: "Years of Serving", 
    value: 25, 
    suffix: "",
    description: "Dedicated service years logged"
  },
  { 
    icon: TrendingUp,
    label: "Stock INventory", 
    value: 3000, 
    suffix: "+",
    description: "Instruments in stock for quick delivery"
  },
];

// CountUp Component
const CountUp: React.FC<{ end: number; suffix: string; duration: number; decimals?: number }> = ({
  end,
  suffix,
  duration,
  decimals = 0,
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
      } else setCount(decimals > 0 ? parseFloat(start.toFixed(decimals)) : Math.floor(start));
    }, 1000 / 60);
    return () => clearInterval(interval);
  }, [end, duration, decimals]);

  return (
    <span className="font-normal text-4xl text-gray-900">
      {decimals > 0 ? count.toFixed(decimals) : count}{suffix}
    </span>
  );
};

const ProfileSection: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const controls = useAnimation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          controls.start("visible");
        }
      },
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [controls]);

  return (
    <section className="relative py-20 " ref={ref}>
      <div className="customWidth mx-auto px-6 lg:px-8">
        
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          
          {/* Left Column - Content */}
          <motion.div
            className="flex flex-col"
            initial={{ opacity: 0, x: -30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
          

            {/* Headline */}
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
              Precision Engineering for Modern Manufacturing
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed mb-4">
              We specialize in industrial automation systems, process control solutions, and manufacturing optimization. Our team brings decades of hands-on experience in implementing reliable, scalable automation infrastructure.
            </p>
            <p className="text-base text-gray-500 leading-relaxed mb-8">
              From PLC programming and SCADA systems to robotics integration and predictive maintenance, we deliver solutions that meet the rigorous demands of modern industrial operations.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-4">
             <ButtonLink
                label="Learn More About Us"
                link="/about"
                variant="solid"
                />

              <ButtonLink
                label="Contact Us"
                link="/contact"
                variant="outline"
                />
            </div>

            
          </motion.div>

          {/* Right Column - Stats Grid */}
          <motion.div
            className="grid grid-cols-2 gap-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isVisible ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            {stats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isVisible ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="bg-white border border-gray-200 rounded-xl p-6 hover:border-primaryBlue hover:shadow-md transition-all"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-2.5 bg-secondaryBlue rounded-lg">
                      <Icon className="w-5 h-5 text-primaryBlue" />
                    </div>
                  </div>
                  <div className="mb-2">
                    <CountUp 
                      end={stat.value} 
                      suffix={stat.suffix} 
                      duration={2}
                      decimals={stat.suffix === '%' ? 1 : 0}
                    />
                  </div>
                  <div className="text-sm font-semibold text-gray-900 mb-1">
                    {stat.label}
                  </div>
                  <div className="text-xs text-gray-500 leading-relaxed">
                    {stat.description}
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