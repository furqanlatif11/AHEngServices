"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useAnimation } from "framer-motion";
import { Award, Users, Clock, TrendingUp, ArrowRight, Phone } from "lucide-react";

// Realistic Stats Data
const stats = [
  { 
    icon: Users,
    label: "Active Clients", 
    value: 87, 
    suffix: "",
    description: "Manufacturing partners worldwide"
  },
  { 
    icon: Award,
    label: "Certifications", 
    value: 12, 
    suffix: "",
    description: "ISO & industry standards"
  },
  { 
    icon: Clock,
    label: "Average Response", 
    value: 4, 
    suffix: "h",
    description: "Technical support availability"
  },
  { 
    icon: TrendingUp,
    label: "Uptime Rate", 
    value: 99.7, 
    suffix: "%",
    description: "System reliability achieved"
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
    <span className="font-semibold text-4xl text-gray-900">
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
            {/* Badge */}
            <div className="inline-flex items-center gap-2 w-fit px-4 py-2 bg-white border border-gray-200 rounded-full mb-6">
              <div className="w-2 h-2 bg-primaryBlue rounded-full"></div>
              <span className="text-sm font-medium text-gray-700">Trusted Since 1998</span>
            </div>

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
              <motion.a
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-primaryBlue text-white rounded-lg hover:bg-opacity-90 transition-all font-medium shadow-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Learn More About Us
                <ArrowRight className="w-4 h-4" />
              </motion.a>

              <motion.a
                href="tel:+31174123456"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white text-primaryBlue border-2 border-primaryBlue rounded-lg hover:bg-primaryBlue hover:text-white transition-all font-medium"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Phone className="w-4 h-4" />
                +31 174 123 456
              </motion.a>
            </div>

            {/* Certifications Bar */}
            <div className="mt-10 pt-6 border-t border-gray-200">
              <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primaryBlue rounded-full"></div>
                  EN ISO 9001:2015
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primaryBlue rounded-full"></div>
                  IEC 61508 SIL 3
                </span>
                <span className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primaryBlue rounded-full"></div>
                  CE Certified
                </span>
              </div>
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

        {/* Bottom Availability Bar */}
        <motion.div
          className="mt-12 p-4 bg-white border border-gray-200 rounded-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="relative flex items-center justify-center">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <div className="absolute w-3 h-3 bg-green-500 rounded-full animate-ping opacity-75"></div>
              </div>
              <span className="text-sm font-medium text-gray-700">Available for consultation</span>
              <span className="text-sm text-gray-500">Monday-Friday, 8AM-6PM CET</span>
            </div>
            <a 
              href="/contact" 
              className="text-sm font-medium text-primaryBlue hover:underline"
            >
              Schedule a consultation →
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default ProfileSection;