"use client";

import React from "react";
import Image from "next/image";
import {
  FaPhone,
  FaEnvelope,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";
import { FiArrowUpRight } from "react-icons/fi";
import Link from "next/link";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative bg-gradient-to-br from-black via-[#1e293b] to-black text-gray-300 pt-16 pb-8 overflow-hidden">
      {/* Glass Blobs */}
      <div className="pointer-events-none absolute -top-40 -left-32 w-[400px] h-[400px] bg-primaryBlue opacity-20 rounded-full blur-[150px]"></div>
      <div className="pointer-events-none absolute -bottom-32 -right-20 w-[300px] h-[300px] bg-primaryBlue opacity-10 rounded-full blur-[120px]"></div>

      {/* CTA Section */}
      <div className="max-w-7xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-12 border-b border-gray-700">
        <div>
          <Image
            src="/assets/images/logo.svg"
            alt="AHE Logo"
            width={160}
            height={50}
            className="mb-5 drop-shadow-lg"
          />
          <h2 className="text-2xl font-bold text-white mb-2">
            A.H. ENGINEERING SERVICES
          </h2>
          <p className="text-base text-gray-400 leading-relaxed max-w-md">
            Your trusted partner in industrial automation, control systems, and
            instrumentation. Based in Lahore, Pakistan.
          </p>
          <p className="mt-4 text-sm text-white">
            Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar, Lahore
          </p>
        </div>
        <div className="glass-card rounded-2xl p-8 bg-white/5 backdrop-blur-md shadow-lg border border-white/10 hover:border-primaryBlue">
          <h3 className="text-2xl text-white font-semibold mb-3">
            Let’s work together
          </h3>
          <p className="text-base text-gray-300 mb-5">
            Ready to upgrade your industrial systems? Reach out for a quote or
            consultation.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-primaryBlue text-white py-3 px-8 rounded-full font-semibold shadow-md hover:bg-white hover:text-primaryBlue transition duration-300 border border-transparent hover:border-primaryBlue"
          >
            Request a Quote
          </Link>
        </div>
      </div>

      {/* Menu Section */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700">
        {[
          {
            title: "Company",
            items: ["About", "Services", "Products", "Contact"],
            baseHref: "/",
          },
          {
            title: "Top Products",
            items: ["Transmitters", "Valves", "Gauges", "Positioners", "Indicators & Controllers"],
            baseHref: "/products/",
          },
          {
            title: "Services",
            items: [
              "Commissioning",
              "PLC Programming",
              "Installation",
              "Products",
            ],
            baseHref: "/service/",
          },
        ].map((section) => (
          <div
            key={section.title}
            className="glass-card rounded-2xl p-6 bg-white/5 backdrop-blur-md border border-white/10 hover:border-primaryBlue transition-colors"
          >
            <h4 className="text-white font-semibold text-lg mb-4">
              {section.title}
            </h4>
            <ul className="space-y-3 text-sm">
              {section.items.map((item) => (
                <li key={item}>
                  <Link
                    href={`${section.baseHref}${item
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                    className="group inline-flex items-end text-white hover:text-primaryBlue transition-colors relative"
                  >
                    {item}
                    <FiArrowUpRight className="ml-2 opacity-0 group-hover:opacity-100 translate-y-[-2px] transition-opacity duration-300 text-white" />
                    <span className="absolute left-0 -bottom-1 w-0 group-hover:w-full h-0.5 bg-primaryBlue transition-all duration-300"></span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}

        {/* Contact */}
        <div className="glass-card rounded-2xl p-6 bg-white/5 backdrop-blur-md border border-white/10 hover:border-primaryBlue transition-colors">
          <h4 className="text-white font-semibold text-lg mb-4">Get in Touch</h4>
          <ul className="space-y-3 text-sm text-white">
            {[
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
            ].map(({ icon, text, href }) => (
              <li className="flex items-center gap-3 flex-shrink-0" key={href}>
                <p className="flex-shrink-0">{icon}</p>
                <Link
                  href={href}
                  className="hover:text-primaryBlue hover:underline transition-colors"
                >
                  {text}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>&copy; {currentYear} <span className="text-white">A.H. Engineering Services</span>. All rights reserved.</p>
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
