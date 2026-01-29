"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Loader2, Cpu, ShoppingCart, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Define services with risk-first micro-descriptions
const services = [
  {
    name: "Installation",
    icon: <Wrench />,
    link: "/service/installation",
    description:
      "Our engineers ensure plant-safe setup, minimizing operational risk during installation.",
  },
  {
    name: "Commissioning",
    icon: <Loader2 />,
    link: "/service/commissioning",
    description:
      "End-to-end system validation, safeguarding your operations with a risk-aware approach.",
  },
  {
    name: "PLC Programming",
    icon: <Cpu />,
    link: "/service/plc-programming",
    description:
      "Customized control logic for safe, efficient, and predictable industrial automation.",
  },
  {
    name: "Products",
    icon: <ShoppingCart />,
    link: "/products",
    description:
      "Wide range of instruments and components, vetted for reliability and operational safety.",
  },
];

const ServiceFloatingNav: React.FC = () => {
  const pathname = usePathname();
  const [showBar, setShowBar] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const activeService = services.find((s) => s.link === pathname) || services[0];

  // Show bar based on scroll
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const nearBottom = scrollY + windowHeight >= document.body.scrollHeight - 200;
      setShowBar(scrollY > 50 && !nearBottom);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);


  return (
    <>
      {/* Desktop / Large Screens */}
      <div
        className={`hidden md:flex fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
          showBar ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12"
        }`}
      >
        <div className="flex gap-6 bg-white border border-gray-200 rounded-full shadow-xl px-8 py-3 relative max-w-5xl justify-between">
          {services.map((service, idx) => {
            const isActive = pathname === service.link;
            const isHovered = activeIndex === idx;

            return (
              <div
                key={idx}
                className="relative flex flex-col items-center"
                onMouseEnter={() => setActiveIndex(idx)}
                onMouseLeave={() => setActiveIndex(null)}
              >
                <Link
                  href={service.link}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-all duration-300 ${
                    isActive
                      ? "bg-primaryBlue text-white shadow-lg"
                      : "text-gray-600 hover:text-primaryBlue"
                  }`}
                >
                  {React.cloneElement(service.icon, {
                    className: `w-5 h-5 ${isActive ? "text-white" : "text-primaryBlue"}`,
                  })}
                  <span className="text-sm font-medium">{service.name}</span>
                </Link>

               
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile / Small Screens */}
      <div className="md:hidden fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 w-[50%] max-w-md">
        <div
          className="bg-white border border-gray-200 shadow-lg rounded-full p-2 flex justify-between items-center cursor-pointer"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          <div className="flex items-center gap-2">
            {React.cloneElement(activeService.icon, { className: "w-5 h-5 text-gray-700" })}
            <span className="font-medium text-gray-700 truncate">{activeService.name}</span>
          </div>
          <ChevronDown
            className={`w-5 h-5 text-gray-700 transition-transform duration-300 ${
              isMobileOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>

        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden bg-white border border-gray-200 shadow-lg rounded-xl mt-2"
            >
              <div className="flex flex-col gap-2 p-4">
                {services.map((service, idx) => {
                  const isActive = pathname === service.link;
                  return (
                    <Link
                      key={idx}
                      href={service.link}
                      className={`flex items-start gap-3 p-3 rounded-lg transition-all duration-300 ${
                        isActive
                          ? "bg-primaryBlue text-white"
                          : "hover:bg-gray-100 text-gray-700"
                      }`}
                      onClick={() => setIsMobileOpen(false)}
                    >
                      {React.cloneElement(service.icon, {
                        className: `w-5 h-5 ${isActive ? "text-white" : "text-gray-600"}`,
                      })}
                      <div className="flex flex-col">
                        <span className="font-medium">{service.name}</span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default ServiceFloatingNav;
