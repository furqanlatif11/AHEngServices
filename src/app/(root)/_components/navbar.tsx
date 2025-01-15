"use client";
import React, { useState, useEffect } from "react";
import "./navbar.scss";
// import Button from "./Button";
import Link from "next/link";
import { faCaretDown } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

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
    document.body.classList.toggle("no-scroll", isMegaMenuOpen);

    return () => {
      document.body.classList.remove("no-scroll");
    };
  }, [isMegaMenuOpen]);

  // Menu Toggles
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const handleMouseEnter = () => setIsMegaMenuOpen(true);
  const handleMouseLeave = () => setIsMegaMenuOpen(false);

  return (
    <nav
      className={`navbar ${isScrolled ? "scrolled" : ""} ${
        isMenuOpen ? "menu-open" : ""
      }`}
    >
      <div className="parentDiv">
        <div className="container mx-auto">
          <Link href="/" className="logo">
            <img
              src="\assets\images\logo.svg"
              alt="AHE Logo"
              className={isScrolled ? "small-logo" : "w-[180px]"}
            />
          </Link>

          {isMobileView ? (
            <>
              <button
                className="mobile-menu-toggle"
                onClick={toggleMenu}
                aria-expanded={isMenuOpen}
              >
                {isMenuOpen ? "X" : "☰"}
              </button>

              {isMenuOpen && (
                <div className="nav-links mobile-menu">
                  <ul className="nav-menu">
                    <li>
                      <Link href="/about">About Us</Link>
                    </li>
                    <li>
                      <Link href="/services">Services</Link>
                    </li>
                    <li>
                      <Link href="/products">Products</Link>
                    </li>
                    <li>
                      <Link href="/team">Team</Link>
                    </li>
                    <li>
                      {/* <Button text="Contact Us" backgroundColor="Background" /> */}
                    </li>
                  </ul>
                </div>
              )}
            </>
          ) : (
            <div className="nav-links">
              <ul className="nav-menu">
                <li>
                  <Link href="/about">About Us</Link>
                </li>
                <li
                  className="dropdown nav-menu"
                  onMouseEnter={handleMouseEnter}
                  onMouseLeave={handleMouseLeave}
                >
                  <button
                    type="button"
                    className="dropdown-toggle "
                    aria-expanded={isMegaMenuOpen}
                  >
                    Products{" "}
                    <FontAwesomeIcon
                      icon={faCaretDown}
                      className="dropdown-arrow"
                    />
                  </button>

                  <div
                    className={`mega-menu ${isMegaMenuOpen ? "open" : ""}`}
                    style={{ top: isScrolled ? "80px" : "110px" }} // Dynamically set top position
                  >
                    <div className="container mx-auto">
                      <div className="grid lg:grid-cols-12 md:grid-cols-1 p-10 gap-4">
                        <div className="lg:col-span-10">
                          <ul className="flex justify-between">
                            <div>
                              <li>
                                <Link href="/products/pressure-instruments">
                                  <div className="flex">
                                    <img
                                      src="\assets\images\pressureInst.svg"
                                      alt="Pressure Instruments"
                                    />
                                    <span className="navProdText">
                                      Pressure Instruments
                                    </span>
                                  </div>
                                  <p className="paragraph">
                                    Measure and monitor pressure levels to
                                    ensure system safety and efficiency.
                                  </p>
                                </Link>
                              </li>
                              <hr className="mt-6 mb-6" />
                              <li>
                                <Link href="/products/temperature-instruments">
                                  <div className="flex">
                                    <img
                                      src="\assets\images\tempInst.svg"
                                      alt="Temperature Instruments"
                                    />
                                    <span className="navProdText">
                                      Temperature Instruments
                                    </span>
                                  </div>
                                  <p className="paragraph">
                                    Track and regulate thermal conditions to
                                    maintain optimal process performance.
                                  </p>
                                </Link>
                              </li>
                            </div>
                            <div className="ml-10">
                              <li>
                                <Link href="/products/level-instruments">
                                  <div className="flex">
                                    <img
                                      src="\assets\images\LevelInst.svg"
                                      alt="Level Instruments"
                                    />
                                    <span className="navProdText">
                                      Level Instruments
                                    </span>
                                  </div>
                                  <p className="paragraph">
                                    Measure and control material levels in tanks
                                    to prevent overflows and shortages.
                                  </p>
                                </Link>
                              </li>
                              <hr className="mt-6 mb-6" />
                              <li>
                                <Link href="/products/flow-instruments">
                                  <div className="flex">
                                    <img
                                      src="\assets\images\flowInst.svg"
                                      alt="Flow Instruments"
                                    />
                                    <span className="navProdText">
                                      Flow Instruments
                                    </span>
                                  </div>
                                  <p className="paragraph">
                                    Measure and control the flow rate of fluids
                                    to ensure efficient process management.
                                  </p>
                                </Link>
                              </li>
                            </div>
                          </ul>
                        </div>
                        <div className="lg:col-span-2 flex">
                          <div className="vertical-divider"></div>
                          <div>
                            <h4>Core Capabilities</h4>
                            <ul>
                              {[
                                "PLC",
                                "SCADA",
                                "HMI",
                                "AC Servo Drives",
                                "Field Instruments",
                              ].map((capability) => (
                                <li key={capability}>
                                  <Link
                                    href={`/capabilities/${capability.toLowerCase()}`}
                                  >
                                    {capability}
                                  </Link>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
                <li>
                  <Link href="/services">Services</Link>
                </li>
                <li>
                  <Link href="/team">Team</Link>
                </li>
                <li>
                  {/* <Button text="Contact Us" backgroundColor="Background" /> */}
                </li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
