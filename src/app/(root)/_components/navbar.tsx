"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  faCaretDown,
  faBars,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import "./navbar.scss";
import Image from "next/image";
import { AlignRight, ChevronDown, Cross } from "lucide-react";
import { CgClose } from "react-icons/cg";
interface MegaMenuItemProps {
  href: string;
  imgSrc: string;
  title: string;
  description: string;
  [key: string]: unknown;
}

const MegaMenuItem: React.FC<MegaMenuItemProps> = ({
  href,
  imgSrc,
  title,
  description,
}) => (
  <Link href={href} className="block group">
    <div className="flex items-center gap-4">
      <Image
        src={imgSrc}
        alt={title}
        width={20}
        height={20}
        className="w-12 h-12 object-contain"
      />
      <div>
        <span className="font-medium text-gray-800 group-hover:text-blue-500 transition">
          {title}
        </span>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </div>
  </Link>
);

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  // Handle Resize and Scroll Events
  useEffect(() => {
    const handleResize = () => setIsMobileView(window.innerWidth <= 768);
    const handleScroll = () => setIsScrolled(window.scrollY > 50);

    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", handleScroll);

    handleResize(); // Set initial state

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Manage Body Scroll Lock
  useEffect(() => {
    document.body.classList.toggle("no-scroll", isMenuOpen);

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isMenuOpen]);

  // Menu Toggles
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const handleMouseEnter = () => setIsMegaMenuOpen(true);
  const handleMouseLeave = () => setIsMegaMenuOpen(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // For controlling mobile drawer
  const linkStyle = (extra?: string) =>
    `inline-block px-4 py-2 hover:text-blue-600 transition-colors duration-300 ${
      isScrolled ? "text-black" : "text-white"
    } ${extra || ""}`;

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };
  return (
    <nav
      className={`navbar ${isScrolled ? "scrolled" : ""} ${
        isMenuOpen ? "menu-open" : ""
      } `}
    >
      <div className="parentDiv">
        <div className="container mx-auto px-2 md:px-6">
          <Link href="/" className="logo">
            <Image
              src="/assets/images/logo.svg"
              alt="AHE Logo"
              width={80}
              height={80}
              className={isScrolled ? "small-logo" : "w-[120px]"}
            />
          </Link>

          <div className="nav-links">
            <ul className="nav-menu">
              <li className={`relative group `}>
                <Link
                  href="/about"
                  className={`inline-block px-4 py-2 hover:text-blue-600 ${
                    isScrolled ? "text-black" : "text-white"
                  }`}
                >
                  About Us
                </Link>
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </li>
              <li
                className={`dropdown nav-menu relative group  ${
                  isScrolled ? "text-black" : "text-white"
                }`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <button
                  type="button"
                  className="dropdown-toggle pt-2 flex items-center"
                  aria-expanded={isMegaMenuOpen}
                >
                  Products <ChevronDown size={20} />
                </button>
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>

                <div
                  className={`mega-menu ${isMegaMenuOpen ? "open" : ""}`}
                  style={{ top: isScrolled ? "67px" : "67px" }}
                >
                  <div className="container mx-auto p-6">
                    <div className="grid lg:grid-cols-12 md:grid-cols-1 gap-6">
                      <div className="lg:col-span-10 grid md:grid-cols-2 gap-6">
                        <div className="space-y-6 mt-10">
                          <MegaMenuItem
                            href="/products/pressure-instruments"
                            imgSrc="/assets/images/pressureInst.svg"
                            title="Pressure Instruments"
                            description="Measure and monitor pressure levels to ensure system safety and efficiency."
                          />
                          <MegaMenuItem
                            href="/products/temperature-instruments"
                            imgSrc="/assets/images/tempInst.svg"
                            title="Temperature Instruments"
                            description="Track and regulate thermal conditions to maintain optimal process performance."
                          />
                        </div>
                        <div className="space-y-6 mt-10">
                          <MegaMenuItem
                            href="/products/level-instruments"
                            imgSrc="/assets/images/LevelInst.svg"
                            title="Level Instruments"
                            description="Measure and control material levels in tanks to prevent overflows and shortages."
                          />
                          <MegaMenuItem
                            href="/products/flow-instruments"
                            imgSrc="/assets/images/flowInst.svg"
                            title="Flow Instruments"
                            description="Measure and control the flow rate of fluids to ensure efficient process management."
                          />
                        </div>
                      </div>
                      <div className="lg:col-span-2 flex gap-4 border-l pl-6">
                        <div>
                          <p className="text-lg font-semibold text-black mb-4 mt-10">
                            Core Capabilities
                          </p>
                          <ul className="space-y-2">
                            {[
                              "PLC",
                              "SCADA",
                              "HMI",
                              "AC Servo Drives",
                              "Field Instruments",
                            ].map((capability) => (
                              <li key={capability}>{capability}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </li>
              <li className="relative group">
                <div className="inline-block px-4 py-2 cursor-pointer hover:text-blue-600 transition-colors duration-300">
                  <a
                    href="/services"
                    className={`${isScrolled ? "text-black" : "text-white"}`}
                  >
                    Services
                  </a>
                  <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                </div>

                {/* Dropdown menu */}
                {/* Dropdown */}
                <ul className="absolute dropdown-list left-1/2 w-auto transform -translate-x-1/2 top-full mt-2 bg-white rounded-xl shadow-xl opacity-0 group-hover:opacity-100 scale-y-0 group-hover:scale-y-100 origin-top transition-all duration-300 z-50 ">
                  <li>
                    <Link
                      href="/services/installation"
                      className="block px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-t-xl"
                    >
                      Installation
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/commissioning"
                      className="block px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      Commissioning
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/services/plc-programming"
                      className="block px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600"
                    >
                      PLC Programming
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/products"
                      className="block px-5 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 rounded-b-xl"
                    >
                      Buy Products
                    </Link>
                  </li>
                </ul>
              </li>

              <li className="relative group">
                <Link
                  href="/team"
                  className={`inline-block px-4 py-2 hover:text-blue-600 ${
                    isScrolled ? "text-black" : "text-white"
                  }`}
                >
                  Team
                </Link>
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </li>
              <li className="relative group">
                <Link
                  href="/contact"
                  className={`inline-block px-4 py-2 hover:text-blue-600 ${
                    isScrolled ? "text-black" : "text-white"
                  }`}
                >
                  Contact Us
                </Link>
                <span className="absolute left-0 -bottom-1 w-full h-[2px] bg-blue-600 scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
              </li>
            </ul>
          </div>

          {isMobileView && (
            <button className="mobile-menu-toggle" onClick={toggleMenu}>
              <AlignRight size={30} className={`${
                    isScrolled ? "text-black" : "text-white"
                  }`}/>
            </button>
          )}
        </div>
      </div>

      {isMobileView && (
        <div className={`mobile-menu ${isMenuOpen ? "open" : ""}`}>
          <button
            className="close-button absolute right-10 top-6"
            onClick={toggleMenu}
          >
            <CgClose
              color="#222222"
              size={20}
              className="bg-white rounded-full"
            />
          </button>
          <ul className="nav-menu">
            <li>
              <Link href="/about" className="block px-4 py-2"  onClick={toggleMenu}>
                About Us
              </Link>
            </li>
            <li>
              <Link
                href="/products/pressure-instruments"
                className="block px-4 py-2"
                onClick={toggleMenu}
              >
                Pressure Instruments
              </Link>
            </li>
            <li>
              <Link
                href="/products/temperature-instruments"
                className="block px-4 py-2"
              >
                Temperature Instruments
              </Link>
            </li>
            <li>
              <Link
                href="/products/level-instruments"
                className="block px-4 py-2"
              >
                Level Instruments
              </Link>
            </li>
            <li>
              <Link
                href="/products/flow-instruments"
                className="block px-4 py-2"
              >
                Flow Instruments
              </Link>
            </li>
            <li>
              <button className="email-button block px-4 py-2">Email Us</button>
            </li>
            <li>
              <Link href="/contact" className="block px-4 py-2"  onClick={toggleMenu}>
                Contact Us
              </Link>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
