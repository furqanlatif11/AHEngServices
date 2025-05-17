"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPhone, faEnvelope } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import "./footer.scss";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white pt-16">
      <div className="customWidth mx-auto px-6 border-b  border-gray-700">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-12 ">
          {/* Company Info */}
          <div>
            <Image
              src="/assets/images/logo.svg"
              alt="AHE Logo"
              width={150}
              height={50}
            />
            <h2 className="text-xl font-bold mt-2">A.H. Engineering Services</h2>
            <p className="mt-4 text-lg text-gray-400">
              Driving Efficiency Through Automation Solutions.
            </p>
            <p className="text-lg mt-2">Lahore, Pakistan</p>
            <p className="text-gray-400">
              Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar, Lahore
            </p>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-xl font-semibold text-gray-100">Menu</h3>
            <ul className="mt-4 space-y-3">
              {["About", "All Products", "Services", "Contact", "FAQs"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`/products/${link}`}
                      className="hover:text-white transition-colors text-gray-300"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-xl font-semibold text-gray-100">
              Explore Products
            </h3>
            <ul className="mt-4 space-y-3">
              {[
                "PLC",
                "SCADA",
                "Valves",
                "Gauges",
                "Positioners",
                "Transmitters",
              ].map((product) => {
                const slug = product.toLowerCase(); // simple slugify
                return (
                  <li key={product}>
                    <a
                      href={`/products/${slug}`}
                      className="hover:text-white transition-colors text-gray-300"
                    >
                      {product}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold text-gray-100">Services</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Consultation",
                "Commisioning",
                "PLC Programming",
                "SCADA Programming",
                "Industrial Installation",
                "Solution By Industires",
              ].map((product) => (
                <li key={product}>
                  <a
                    href="#"
                    className="hover:text-white transition-colors text-gray-300"
                  >
                    {product}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-center gap-8 items-center my-6">
          <div className="flex space-x-6">
            <a
              href="tel:+923218438377"
              className="flex items-center text-gray-300 hover:text-orange-500 transition"
            >
              <FontAwesomeIcon icon={faPhone} className="mr-2" />
              +92 321-8438377
            </a>
            <a
              href="tel:+923218468477"
              className="flex items-center text-gray-300 hover:text-orange-500 transition"
            >
              <FontAwesomeIcon icon={faPhone} className="mr-2" />
              +92 321-8468477
            </a>
          </div>

          {/* Email */}
          <div className="mt-4 md:mt-0">
            <a
              href="mailto:sales@ahengineeringservices.com"
              className="flex items-center text-gray-300 hover:text-orange-500 transition"
            >
              <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
              sales@ahengineeringservices.com
            </a>
          </div>
          <div className="mt-4 md:mt-0">
            <a
              href="mailto:faizan@ahengineeringservices.com"
              className="flex items-center text-gray-300 hover:text-orange-500 transition"
            >
              <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
              faizan@ahengineeringservices.com
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="customWidth">
        {/* Copyright */}
        <div className=" text-gray-400 text-center p-4">
          &copy; {currentYear} <span className="text-primaryRed">AH Engineering Services</span>. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
