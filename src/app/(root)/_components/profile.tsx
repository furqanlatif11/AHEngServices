'use client';
import React, { useState, useEffect, useRef } from "react";

// Achievement Data
const stats = [
  { title: "Clients Served", value: 100, suffix: "+", icon: "👥" },
  { title: "Projects Completed", value: 1200, suffix: "+", icon: "🏗️" },
  { title: "Years of Serving", value: 25, suffix: "+", icon: "🏢" },
  { title: "Stock Inventory", value: 3000, suffix: "+", icon: "📦" },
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
    <section ref={ref} className="py-10 px-6 md:px-0">
      <div className="container customWidth px:6 md:px-0 mx-auto text-center">
        <h2 className="sectionHeading pb-10 font-bold text-gray-800 mb-6">Our Achievements</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white  shadow-lg rounded-lg p-6 flex flex-col items-center border border-[#FF7F3E]"
            >
              <span className="text-5xl">{stat.icon}</span>
              <h3 className="sectionHeading mt-4 font-bold text-blue-600">
                {isVisible ? (
                  <CountUp end={stat.value} suffix={stat.suffix} duration={3} />
                ) : (
                  "0"
                )}
              </h3>
              <p className="text-gray-700 text-lg">{stat.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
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
