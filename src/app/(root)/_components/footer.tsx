'use client';

import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faPhone, faEnvelope } from '@fortawesome/free-solid-svg-icons';
import Image from 'next/image';
import './footer.scss';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-white py-16">
      <div className="customWidth mx-auto px-6">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 pb-12 border-b border-gray-700">
          {/* Company Info */}
          <div>
            <Image src="/assets/images/logo.svg" alt="AHE Logo" width={150} height={50} />
            <p className="mt-4 text-lg text-gray-400">
              Driving Efficiency Through Automation Solutions.
            </p>
          </div>

          {/* Contact Information */}
          <div>
            <h3 className="text-xl font-semibold text-gray-100">Get in Touch</h3>
            <div className="mt-4">
              <Image src="/assets/images/pakistan-flag-icon.svg" alt="Pak Flag" width={50} height={30} />
              <p className="text-lg mt-2">Lahore, Pakistan</p>
              <p className="text-gray-400">
                Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar, Lahore
              </p>
            </div>
          </div>

          {/* Quick Links */}
          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-gray-100">Quick Links</h3>
              <ul className="mt-4 space-y-3">
                {['About Us', 'Meet the Team', 'Services', 'FAQs'].map((link) => (
                  <li key={link}>
                    <a href="#" className="hover:text-white transition-colors text-gray-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Products */}
            <div>
              <h3 className="text-xl font-semibold text-gray-100">Products</h3>
              <ul className="mt-4 space-y-3">
                {['Flow Instruments', 'Level Instruments', 'Pressure Instruments', 'Temperature Instruments'].map((product) => (
                  <li key={product}>
                    <a href="#" className="hover:text-white transition-colors text-gray-300">
                      {product}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-8">
          {/* Contact Icons */}
          <div className="flex space-x-6">
            <a href="tel:+923218438377" className="flex items-center text-gray-300 hover:text-orange-500 transition">
              <FontAwesomeIcon icon={faPhone} className="mr-2" />
              +92 321-8438377
            </a>
            <a href="tel:+923218468477" className="flex items-center text-gray-300 hover:text-orange-500 transition">
              <FontAwesomeIcon icon={faPhone} className="mr-2" />
              +92 321-8468477
            </a>
          </div>

          {/* Email */}
          <div className="mt-4 md:mt-0">
            <a href="mailto:sales@ahengineeringservices.com" className="flex items-center text-gray-300 hover:text-orange-500 transition">
              <FontAwesomeIcon icon={faEnvelope} className="mr-2" />
              sales@ahengineeringservices.com
            </a>
          </div>

          {/* Copyright */}
          <div className="mt-4 md:mt-0 text-gray-400">
            &copy; {currentYear} AH Engineering Services. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
