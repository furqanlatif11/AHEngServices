"use client";
import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion"; // Import framer motion
import Link from "next/link";

// Achievement Data
const stats = [
  { title: "Clients Served", value: 100, suffix: "+", icon: "" },
  { title: "Projects Completed", value: 1200, suffix: "+", icon: "" },
  { title: "Years of Serving", value: 25, suffix: "+", icon: "" },
  { title: "Stock Inventory", value: 3000, suffix: "+", icon: "" },
];

const ProfileSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Function to start counting animation when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 } // Trigger when 50% is visible
    );

    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.section
      ref={ref}
      className=" px-6 md:px-0"
      initial={{ opacity: 0, y: 50 }} // Initial state (hidden and slightly moved down)
      whileInView={{ opacity: 1, y: 0 }} // Reveals the element when in view
      transition={{ duration: 0.8 }} // Duration of the animation
    >
      {/* Full-width Background Container */}
      <div className="relative w-full">
        {/* Content Wrapper with Custom Width */}
        <div className="mx-auto md:px-0 grid grid-cols-1 md:grid-cols-2 ">
          {/* Left Side - Text Section (White Background) */}
          <div className="md:flex md:justify-end">
            <div className="md:w-3/4 space-y-6 md:p-6">
              <h4 className="text-lg font-bold text-primaryBlue">
                Welcome to AH Engineering Services
              </h4>
              <h2 className="sectionHeading font-bold text-gray-800">
                Simplifying Automation and Industrial Solutions
              </h2>
              <p className="paragraph text-gray-600">
                AH Engineering Services is dedicated to providing advanced
                automation and industrial solutions that drive efficiency and
                innovation. With a team of highly skilled engineers and a deep
                understanding of various industries, we specialize in offering
                tailored services that help businesses streamline their
                operations, enhance safety, and boost productivity.
              </p>
              <p className="paragraph text-gray-600">
                We offer a wide range of solutions, including process automation
                for manufacturing, cutting-edge smart manufacturing systems, and
                energy optimization services. Our expertise in oil & gas, power
                & energy, and process automation industries enables us to design
                systems that ensure reliability, safety, and cost-efficiency.
              </p>
              {/* <p className="paragraph text-gray-600">
              Our team takes pride in developing customized solutions for every client, taking into account their unique business challenges and objectives. Whether you're looking to implement predictive maintenance systems, automate complex operations, or enhance energy efficiency in your facility, AH Engineering Services is your trusted partner for transforming industrial operations.
              </p> */}
              <Link href="/about">
                <button className="border border-primaryBlue text-primaryBlue py-2 mt-4  px-4 rounded-full hover:bg-primaryBlue hover:text-white transition">
                  Learn More
                </button>
              </Link>
            </div>
          </div>
          {/* Right Side - Achievement Stats (Blue Background) */}
          <div className="bg-primaryBlue p-6 mt-4 md:mt-0">
            <div className="w-full h-full flex justify-center  md:justify-start  items-center">
              <div className="w-3/4">
                <div className="flex justify-center items-center">
                  <div className="grid grid-cols-2 gap-6">
                    {stats.map((stat, index) => (
                      <div
                        key={index}
                        className="flex flex-col items-center py-10"
                      >
                        <h3 className="text-5xl md:text-7xl font-bold text-white">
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
                        <p className="text-lg text-white mt-4">{stat.title}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

// CountUp Component for Smooth Counting Animation
const CountUp: React.FC<{ end: number; suffix: string; duration: number }> = ({
  end,
  suffix,
  duration,
}) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const stepTime = (duration * 1000) / end;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [end, duration]);

  return <>{count + suffix}</>;
};

export default ProfileSection;
