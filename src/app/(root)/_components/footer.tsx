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
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-300 pt-20 pb-10 relative">
      {/* CTA Section */}
      <div className="customWidth px-6 pb-16  border-gray-800 grid md:grid-cols-2 gap-16">
        <div>
          <Image
            src="/assets/images/logo.svg"
            alt="AHE Logo"
            width={160}
            height={50}
            className="mb-5"
          />
          <h2 className="text-2xl font-bold text-white mb-3">
            A.H. Engineering Services
          </h2>
          <p className="text-lg leading-relaxed">
            Your trusted partner in industrial automation, control systems, and
            instrumentation. Based in Lahore, Pakistan.
          </p>
          <p className="mt-4 text-base text-gray-400">
            Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar, Lahore
          </p>
        </div>

        <div className="flex flex-col justify-center">
          <h3 className="text-2xl text-white font-semibold mb-4">
            Let’s work together
          </h3>
          <p className="text-lg mb-6">
            Ready to upgrade your industrial systems? Reach out for a quote or
            consultation.
          </p>
          <a
            href="/contact"
            className="inline-block bg-primaryBlue text-white py-3 px-8 rounded-full hover:bg-secondaryBlue hover:text-primaryBlue transition-all duration-300"
          >
            Request a Quote
          </a>
        </div>
      </div>

      {/* Middle Section */}
      <div className="customWidth px-6 py-20 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-14 border-b border-gray-800">
  {/* Company Menu */}
  <div className="py-10">
    <h4 className="text-white font-semibold text-lg mb-5">Company</h4>
    <ul className="space-y-3">
      {["About", "Services", "All Products", "Contact"].map((item) => (
        <li key={item}>
          <a
            href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
            className="group inline-flex items-end text-white hover:text-primaryBlue transition-colors"
          >
            {item}
            <FiArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 translate-y-[-2px] transition-opacity duration-300" />
          </a>
        </li>
      ))}
    </ul>
  </div>

  {/* Products */}
  <div className="py-10">
    <h4 className="text-white font-semibold text-lg mb-5">Top Products</h4>
    <ul className="space-y-3">
      {["PLC", "Valves", "SCADA", "Transmitters", "Positioners", "Gauges"].map((prod) => (
        <li key={prod}>
          <a
            href={`/products/${prod.toLowerCase()}`}
            className="group inline-flex items-end text-white hover:text-primaryBlue transition-colors"
          >
            {prod}
            <FiArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 translate-y-[-2px] transition-opacity duration-300" />
          </a>
        </li>
      ))}
    </ul>
  </div>

  {/* Services */}
  <div className="py-10">
    <h4 className="text-white font-semibold text-lg mb-5">Services</h4>
    <ul className="space-y-3">
      {[
        "Consultation",
        "Commissioning",
        "PLC Programming",
        "SCADA Programming",
        "Industrial Installation",
        "By Industry",
      ].map((serv) => (
        <li key={serv}>
          <a
            href="#"
            className="group flex items-end text-white hover:text-primaryBlue transition-colors"
          >
            {serv}
            <FiArrowUpRight className="ml-1 opacity-0 group-hover:opacity-100 translate-y-[-2px] transition-opacity duration-300" />
          </a>
        </li>
      ))}
    </ul>
  </div>

  {/* Contact Info */}
  <div className="py-10">
    <h4 className="text-white font-semibold text-lg mb-5">Get in Touch</h4>
    <ul className="space-y-3 text-sm text-white">
      <li className="flex items-center">
        <FaPhone className="mr-3 text-orange-500" />
        +92 321-8438377
      </li>
      <li className="flex items-center">
        <FaPhone className="mr-3 text-orange-500" />
        +92 321-8468477
      </li>
      <li className="flex items-center">
        <FaEnvelope className="mr-3 text-orange-500" />
        sales@ahengineeringservices.com
      </li>
      <li className="flex items-center">
        <FaEnvelope className="mr-3 text-orange-500" />
        faizan@ahengineeringservices.com
      </li>
    </ul>
  </div>
</div>


      {/* Bottom Section */}
      <div className="customWidth px-6 pt-10 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500 gap-4">
        <p>
          &copy; {currentYear} A.H. Engineering Services. All rights reserved.
        </p>
        <div className="flex gap-4">
          <a href="#" className="hover:text-white transition-colors">
            <FaFacebookF />
          </a>
          <a href="#" className="hover:text-white transition-colors">
            <FaLinkedinIn />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
