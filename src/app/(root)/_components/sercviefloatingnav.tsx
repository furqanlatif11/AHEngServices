"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Wrench,
  Loader2,
  Cpu,
  ShoppingCart,
} from "lucide-react";
import { h3 } from "framer-motion/client";

const services = [
  {
    name: "Installation",
    icon: <Wrench className="h-5 w-5" />,
    link: "/service/installation",
  },
  {
    name: "Commissioning",
    icon: <Loader2 className="h-5 w-5" />,
    link: "/service/commissioning",
  },
  {
    name: "PLC Programming",
    icon: <Cpu className="h-5 w-5" />,
    link: "/service/plc-programming",
  },
  {
    name: "Products",
    icon: <ShoppingCart className="h-5 w-5" />,
    link: "/service/products",
  },
];

const ServiceFloatingNav: React.FC = () => {
  const [showBar, setShowBar] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setShowBar(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`fixed bottom-0 left-1/2 transform -translate-x-1/2 transition-all duration-500 z-10 ${
        showBar ? "translate-y-[-20px] opacity-100" : "translate-y-full opacity-0"
      }`}
    >
      <div className="bg-white border shadow-md rounded-full px-3 py-2 flex gap-6 items-center justify-center w-auto border-primaryBlue">
        {services.map((service, idx) => {
          const isActive = pathname === service.link;

          return (
            
            <Link
              key={idx}
              href={service.link}
              className={`flex flex-col items-center text-xs transition ${
                isActive
                  ? "text-white font-semibold bg-primaryBlue rounded-full px-4 py-2"
                  : "text-gray-700 hover:text-blue-600"
              }`}
            >
              {React.cloneElement(service.icon, {
                className: `h-5 w-5 ${
                  isActive ? "text-white " : "text-gray-500"
                }`,
              })}
              <span className="mt-1">{service.name}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

export default ServiceFloatingNav;
