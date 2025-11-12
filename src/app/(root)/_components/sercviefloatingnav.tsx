"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Wrench, Loader2, Cpu, ShoppingCart, ChevronUp } from "lucide-react";

const services = [
  { name: "Installation", icon: <Wrench />, link: "/service/installation" },
  { name: "Commissioning", icon: <Loader2 />, link: "/service/commissioning" },
  { name: "PLC Programming", icon: <Cpu />, link: "/service/plc-programming" },
  { name: "Products", icon: <ShoppingCart />, link: "/products" },
];

const ServiceFloatingNav: React.FC = () => {
  const [showBar, setShowBar] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const activeService = services.find((s) => s.link === pathname) || services[0];

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      const fullHeight = document.body.scrollHeight;
      const nearBottom = scrollY + windowHeight >= fullHeight - 300;
      const shouldShow = scrollY > 50 && !nearBottom;
      setShowBar(shouldShow);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* Desktop / large screens */}
      <div
        className={`hidden md:flex fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-500 ${
          showBar ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
        }`}
      >
        <div className="flex gap-6 px-6 py-3 bg-white/90 backdrop-blur-md border border-gray-200 rounded-full shadow-xl">
          {services.map((service, idx) => {
            const isActive = pathname === service.link;
            return (
              <Link
                key={idx}
                href={service.link}
                className={`
                  flex flex-col items-center justify-center min-w-[120px]
                  transition-all duration-300
                  ${isActive
                    ? "bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg rounded-full px-4 py-2"
                    : "text-gray-600 hover:text-blue-600"}
                `}
              >
                {React.cloneElement(service.icon, {
                  className: `w-6 h-6 mb-1 ${isActive ? "text-white" : "text-gray-500"}`,
                })}
                <span className="text-xs sm:text-sm truncate text-center">{service.name}</span>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Mobile / small screens */}
      <div className="md:hidden fixed bottom-4 left-1/2 transform -translate-x-1/2 z-50 w-[90%] max-w-md">
        {/* Active Service Bar */}
        <div
          className="flex justify-between items-center bg-white/90 backdrop-blur-md border border-gray-200 rounded-full shadow-lg p-2 px-4"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          <div className="flex items-center gap-2">
            {React.cloneElement(activeService.icon, { className: "w-5 h-5 text-gray-700" })}
            <span className="font-medium text-gray-700 truncate">{activeService.name}</span>
          </div>
          <ChevronUp
            className={`w-5 h-5 text-gray-700 transition-transform duration-300 ${
              isMobileMenuOpen ? "rotate-180" : "rotate-0"
            }`}
          />
        </div>

        {/* Slide-up menu */}
        <div
          className={`overflow-hidden transition-all duration-500 mt-2 bg-white/95 rounded-xl shadow-lg ${
            isMobileMenuOpen ? "max-h-64 p-4" : "max-h-0 p-0"
          }`}
        >
          <div className="flex flex-col gap-4">
            {services.map((service, idx) => {
              const isActive = pathname === service.link;
              return (
                <Link
                  key={idx}
                  href={service.link}
                  className={`
                    flex items-center gap-3 px-4 py-2 rounded-lg transition-all duration-300
                    ${isActive
                      ? "bg-blue-500 text-white"
                      : "text-gray-700 hover:bg-gray-100"}
                  `}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {React.cloneElement(service.icon, {
                    className: `w-5 h-5 ${isActive ? "text-white" : "text-gray-500"}`,
                  })}
                  <span className="text-sm font-medium">{service.name}</span>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
};

export default ServiceFloatingNav;
