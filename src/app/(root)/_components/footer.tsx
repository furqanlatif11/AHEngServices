"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaEnvelope, FaFacebookF, FaLinkedinIn } from "react-icons/fa";
import { FiArrowUpRight, FiChevronDown } from "react-icons/fi";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const menus = [
    {
      title: "Company",
      items: ["About", "Services", "Products", "Contact"],
      baseHref: "/",
    },
    {
      title: "Top Products",
      items: [
        "Transmitters",
        "Valves",
        "Gauges",
        "Positioners",
        "Indicators & Controllers",
      ],
      baseHref: "/products/",
    },
    {
      title: "Services",
      items: ["Installation", "Commissioning", "PLC Programming", "Products"],
      baseHref: "/service/",
    },
  ];

  const contacts = [
    {
      icon: <FaPhone className="text-primaryBlue" />,
      text: "+92 321-8438377",
      href: "tel:+923218438377",
    },
    {
      icon: <FaPhone className="text-primaryBlue" />,
      text: "+92 321-8468477",
      href: "tel:+923218468477",
    },
    {
      icon: <FaEnvelope className="text-primaryBlue" />,
      text: "sales@ahengineeringservices.com",
      href: "mailto:sales@ahengineeringservices.com",
    },
    {
      icon: <FaEnvelope className="text-primaryBlue" />,
      text: "faizan@ahengineeringservices.com",
      href: "mailto:faizan@ahengineeringservices.com",
    },
  ];

  return (
    <footer className="relative bg-black text-gray-300 pt-16 pb-8 overflow-hidden">
      {/* Decorative blobs */}
      <div className="pointer-events-none absolute -top-40 -left-32 w-[400px] h-[400px] bg-primaryBlue opacity-20 rounded-full blur-[150px]" />
      <div className="pointer-events-none absolute -bottom-32 -right-20 w-[300px] h-[300px] bg-primaryBlue opacity-10 rounded-full blur-[120px]" />

      {/* Top CTA Section */}
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 border-b border-gray-700 pb-16">
        <div>
          <Image
            src="/assets/images/logo.svg"
            alt="AHE Logo"
            width={160}
            height={50}
            className="mb-5 drop-shadow-lg"
          />
          <h2 className="text-2xl font-bold text-white mb-2">
            A. H. ENGINEERING SERVICES
          </h2>
          <p className="text-gray-400 leading-relaxed max-w-md">
            Your trusted partner in industrial automation, control systems, and
            instrumentation. Based in Lahore, Pakistan.
          </p>
          <p className="mt-4 text-sm text-white">
            Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar, Lahore
          </p>
        </div>
        <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-8 shadow-lg hover:border-primaryBlue transition-colors flex flex-col justify-between">
          <h3 className="text-2xl text-white font-semibold mb-3">
            Let’s work together
          </h3>
          <p className="text-gray-300 mb-5">
            Ready to upgrade your industrial systems? Reach out for a quote or
            consultation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-gradient-to-r from-primaryBlue to-cyan-500 text-white py-3 px-8 rounded-full font-semibold shadow-md hover:scale-105 transition transform duration-300 border border-transparent hover:border-cyan-400 hover:text-white"
          >
            Request a Quote
          </Link>
        </div>
      </div>

      {/* Menus & Contact */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700">
        {/* Menus */}
        {menus.map((menu) => (
          <div key={menu.title} className="flex flex-col">
            <h4
              className="text-white font-semibold text-lg mb-4 flex justify-between items-center md:block cursor-pointer"
              onClick={() =>
                setOpenMenu(openMenu === menu.title ? null : menu.title)
              }
            >
              {menu.title}
              <FiChevronDown
                className={`md:hidden w-5 h-5 transition-transform duration-300 ${openMenu === menu.title ? "rotate-180" : "rotate-0"}`}
              />
            </h4>
            <ul
              className={`flex flex-col gap-3 text-sm transition-all duration-300 overflow-hidden md:max-h-full ${openMenu === menu.title ? "max-h-60" : "max-h-0 md:max-h-full"}`}
            >
              {menu.items.map((item) => (
                <li key={item}>
                  <Link
                    href={`${menu.baseHref}${item.toLowerCase().replace(/\s+/g, "-")}`}
                    className="group inline-flex items-end text-gray-400 hover:text-white transition-colors relative"
                  >
                    {item}
                    <FiArrowUpRight className="ml-2 opacity-0 group-hover:opacity-100 translate-y-[-2px] transition-opacity duration-300 text-white" />
                    <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-white transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact Info */}
        <div className="flex flex-col gap-4">
          <h4 className="text-white font-semibold text-lg mb-4">
            Get in Touch
          </h4>
          {contacts.map(({ icon, text, href }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 hover:text-primaryBlue transition-colors"
            >
              <span>{icon}</span>
              <span>{text}</span>
            </Link>
          ))}
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>
          &copy; {currentYear}{" "}
          <span className="text-white">A.H. Engineering Services</span>. All
          rights reserved.
        </p>
        <div className="flex gap-3">
          <Link
            href="https://www.facebook.com/profile.php?id=61579167981223"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="bg-primaryBlue hover:bg-white hover:text-primaryBlue text-white rounded-full p-2 transition duration-300 shadow-lg hover:scale-110"
          >
            <FaFacebookF />
          </Link>
          <Link
            href="https://www.linkedin.com/company/ah-engineering-services/"
            aria-label="LinkedIn"
            className="bg-primaryBlue hover:bg-white hover:text-primaryBlue text-white rounded-full p-2 transition duration-300 shadow-lg hover:scale-110"
          >
            <FaLinkedinIn />
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
