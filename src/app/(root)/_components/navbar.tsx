"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import "./navbar.scss";
import Image from "next/image";
import { AlignRight, ChevronDown, ChevronRight } from "lucide-react";
import { CgClose } from "react-icons/cg";
// interface MegaMenuItemProps {
//   href: string;
//   imgSrc: string;
//   title: string;
//   description: string;
//   [key: string]: unknown;
// }

// const MegaMenuItem: React.FC<MegaMenuItemProps> = ({
//   href,
//   imgSrc,
//   title,
//   description,
// }) => (
//   <Link href={href} className="block group">
//     <div className="flex items-center gap-4">
//       <Image
//         src={imgSrc}
//         alt={title}
//         width={20}
//         height={20}
//         className="w-12 h-12 object-contain"
//       />
//       <div>
//         <span className="font-medium text-primaryDark group-hover:text-blue-500 transition">
//           {title}
//         </span>
//         <p className="text-sm text-primaryDark">{description}</p>
//       </div>
//     </div>
//   </Link>
// );

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMobileView, setIsMobileView] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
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
  // const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false); // For controlling mobile drawer
  // const linkStyle = (extra?: string) =>
  //   `inline-block px-4 py-2 hover:text-blue-600 transition-colors duration-300 ${
  //     isScrolled ? "text-black" : "text-white"
  //   } ${extra || ""}`;

  // const toggleMobileMenu = () => {
  //   setIsMobileMenuOpen((prev) => !prev);
  // };
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);

    // Initial scroll state check and cleanup
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);
  const applyScrolled = isScrolled || pathname === "/about";
  return (
    <nav
      className={`navbar ${applyScrolled ? "scrolled" : ""} ${
        isMenuOpen ? "menu-open" : ""
      }`}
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
              <li className="relative group">
                <Link
                  href="/"
                  className={`inline-block px-4 py-2 ${
                    pathname === "/"
                      ? "text-primaryBlue"
                      : isScrolled || pathname === "/about"
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  Home
                </Link>

                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-primaryBlue transition-transform duration-300 ${
                    pathname === "/"
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </li>

              <li className="relative group">
                <Link
                  href="/about"
                  className={`inline-block px-4 py-2 ${
                    pathname === "/about"
                      ? "text-black"
                      : isScrolled
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  About
                </Link>
                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-primaryBlue transition-transform duration-300 ${
                    pathname === "/about"
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </li>

              <li
                className={`relative group ${
                  pathname === "/about" || isScrolled
                    ? "text-black"
                    : "text-white"
                }`}
                onMouseEnter={handleMouseEnter}
                onMouseLeave={handleMouseLeave}
              >
                <Link
                  href="/products"
                  className="pt-2 flex items-center gap-1"
                  aria-expanded={isMegaMenuOpen}
                >
                  Products <ChevronDown size={20} />
                </Link>

                {/* Underline hover/active indicator */}
                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-primaryBlue transition-transform duration-300 ${
                    pathname.startsWith("/products")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>

                {/* Mega Menu Dropdown */}
                <div
                  className={`absolute -left-3/4 mt-2 bg-gray-100 shadow-xl border border-gray-200 rounded-md py-6 px-6 min-w-[500px] z-50 transform transition-all duration-300 ${
                    isMegaMenuOpen
                      ? "opacity-100 translate-y-0 pointer-events-auto"
                      : "opacity-0 -translate-y-2 pointer-events-none"
                  }`}
                >
                  <div className="grid grid-cols-2 gap-4">
                    {/* Column 1 */}
                    <div className="space-y-2">
                      {[
                        "Transmitters",
                        "Gauges",
                        "Valves",
                        "Positioners",
                        "RTDs & Thermocouples",
                        "Flow Meters",
                        "Indicators & Controllers",
                      ].map((item) => (
                        <Link
                          key={item}
                          href={`/products/${item
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                          className="flex items-center justify-between gap-1 px-3 py-2 bg-white rounded-md text-black hover:text-primaryBlue transition-colors duration-200"
                        >
                          {item}
                          <ChevronRight
                            size={15}
                            className="text-primaryBlue"
                          />
                        </Link>
                      ))}
                    </div>

                    {/* Column 2 */}
                    <div className="space-y-2">
                      {[
                        "Temperature Sensors",
                        "Level Sensors",
                        "Pressure Switches",
                        "Signal Converters",
                      ].map((item) => (
                        <Link
                          key={item}
                          href={`/products/${item
                            .toLowerCase()
                            .replace(/\s+/g, "-")}`}
                          className="flex items-center justify-between gap-1 px-3 py-2 bg-white rounded-md text-black hover:text-primaryBlue transition-colors duration-200"
                        >
                          {item}
                          <ChevronRight
                            size={15}
                            className="text-primaryBlue"
                          />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </li>

              <li className="relative group">
                <Link
                  href="/services"
                  className={`inline-block px-4 py-2 ${
                    pathname === "/services"
                      ? "text-blue-600"
                      : pathname === "/about"
                      ? "text-black"
                      : isScrolled
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  Services
                </Link>
                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-primaryBlue transition-transform duration-300 ${
                    pathname === "/services"
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </li>

              {/* <li className="relative group">
                <Link
                  href="/contact"
                  className={`inline-block px-4 py-2 ${
                    pathname === "/contact"
                      ? "text-blue-600"
                      : isScrolled
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  FAQs
                </Link>
                </li> */}

              <li className="relative group">
                <Link
                  href="/contact"
                  className={`inline-block px-4 py-2 ${
                    pathname === "/contact"
                      ? "text-blue-600"
                      : pathname === "/about"
                      ? "text-black"
                      : isScrolled
                      ? "text-black"
                      : "text-white"
                  }`}
                >
                  Contact
                </Link>
                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-primaryBlue transition-transform duration-300 ${
                    pathname === "/contact"
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
              </li>
            </ul>
          </div>
          {!isMobileView && (
            <div className="nav-buttons ">
              <button
                className={`bg-white text-center w-44 rounded-full h-12 relative text-black text-xl font-semibold group ${
                  isScrolled ? "border border-blue-600" : ""
                }`}
                type="button"
              >
                <a href="mailto:sales@ahengineeringservices.com">
                  <div className="bg-primaryBlue rounded-full h-10 w-1/4 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[166px] z-10 duration-500">
                    <svg
                      fill="#FFFFFF"
                      height="25px"
                      width="25px"
                      version="1.1"
                      id="Capa_1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 483.3 483.3"
                    >
                      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        {" "}
                        <g>
                          {" "}
                          <g>
                            {" "}
                            <path d="M424.3,57.75H59.1c-32.6,0-59.1,26.5-59.1,59.1v249.6c0,32.6,26.5,59.1,59.1,59.1h365.1c32.6,0,59.1-26.5,59.1-59.1 v-249.5C483.4,84.35,456.9,57.75,424.3,57.75z M456.4,366.45c0,17.7-14.4,32.1-32.1,32.1H59.1c-17.7,0-32.1-14.4-32.1-32.1v-249.5 c0-17.7,14.4-32.1,32.1-32.1h365.1c17.7,0,32.1,14.4,32.1,32.1v249.5H456.4z"></path>{" "}
                            <path d="M304.8,238.55l118.2-106c5.5-5,6-13.5,1-19.1c-5-5.5-13.5-6-19.1-1l-163,146.3l-31.8-28.4c-0.1-0.1-0.2-0.2-0.2-0.3 c-0.7-0.7-1.4-1.3-2.2-1.9L78.3,112.35c-5.6-5-14.1-4.5-19.1,1.1c-5,5.6-4.5,14.1,1.1,19.1l119.6,106.9L60.8,350.95 c-5.4,5.1-5.7,13.6-0.6,19.1c2.7,2.8,6.3,4.3,9.9,4.3c3.3,0,6.6-1.2,9.2-3.6l120.9-113.1l32.8,29.3c2.6,2.3,5.8,3.4,9,3.4 c3.2,0,6.5-1.2,9-3.5l33.7-30.2l120.2,114.2c2.6,2.5,6,3.7,9.3,3.7c3.6,0,7.1-1.4,9.8-4.2c5.1-5.4,4.9-14-0.5-19.1L304.8,238.55z"></path>{" "}
                          </g>{" "}
                        </g>{" "}
                      </g>
                    </svg>
                  </div>
                  <p className="translate-x-2 text-base">Get Quote</p>
                </a>
              </button>
              <button
                className={`bg-white text-center w-48 rounded-full h-12 relative text-black text-xl font-semibold group ${
                  isScrolled ? "border border-primaryDark" : ""
                }`}
                type="button"
              >
                <a href="tel:+923218468477">
                  <div className="bg-primaryDark rounded-full h-10 w-1/4 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[184px] z-10 duration-500">
                    <svg
                      fill="#FFFFFF"
                      height="23px"
                      width="23px"
                      version="1.1"
                      id="Capa_1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 473.806 473.806"
                    >
                      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        {" "}
                        <g>
                          {" "}
                          <g>
                            {" "}
                            <path d="M374.456,293.506c-9.7-10.1-21.4-15.5-33.8-15.5c-12.3,0-24.1,5.3-34.2,15.4l-31.6,31.5c-2.6-1.4-5.2-2.7-7.7-4 c-3.6-1.8-7-3.5-9.9-5.3c-29.6-18.8-56.5-43.3-82.3-75c-12.5-15.8-20.9-29.1-27-42.6c8.2-7.5,15.8-15.3,23.2-22.8 c2.8-2.8,5.6-5.7,8.4-8.5c21-21,21-48.2,0-69.2l-27.3-27.3c-3.1-3.1-6.3-6.3-9.3-9.5c-6-6.2-12.3-12.6-18.8-18.6 c-9.7-9.6-21.3-14.7-33.5-14.7s-24,5.1-34,14.7c-0.1,0.1-0.1,0.1-0.2,0.2l-34,34.3c-12.8,12.8-20.1,28.4-21.7,46.5 c-2.4,29.2,6.2,56.4,12.8,74.2c16.2,43.7,40.4,84.2,76.5,127.6c43.8,52.3,96.5,93.6,156.7,122.7c23,10.9,53.7,23.8,88,26 c2.1,0.1,4.3,0.2,6.3,0.2c23.1,0,42.5-8.3,57.7-24.8c0.1-0.2,0.3-0.3,0.4-0.5c5.2-6.3,11.2-12,17.5-18.1c4.3-4.1,8.7-8.4,13-12.9 c9.9-10.3,15.1-22.3,15.1-34.6c0-12.4-5.3-24.3-15.4-34.3L374.456,293.506z M410.256,398.806 C410.156,398.806,410.156,398.906,410.256,398.806c-3.9,4.2-7.9,8-12.2,12.2c-6.5,6.2-13.1,12.7-19.3,20 c-10.1,10.8-22,15.9-37.6,15.9c-1.5,0-3.1,0-4.6-0.1c-29.7-1.9-57.3-13.5-78-23.4c-56.6-27.4-106.3-66.3-147.6-115.6 c-34.1-41.1-56.9-79.1-72-119.9c-9.3-24.9-12.7-44.3-11.2-62.6c1-11.7,5.5-21.4,13.8-29.7l34.1-34.1c4.9-4.6,10.1-7.1,15.2-7.1 c6.3,0,11.4,3.8,14.6,7c0.1,0.1,0.2,0.2,0.3,0.3c6.1,5.7,11.9,11.6,18,17.9c3.1,3.2,6.3,6.4,9.5,9.7l27.3,27.3 c10.6,10.6,10.6,20.4,0,31c-2.9,2.9-5.7,5.8-8.6,8.6c-8.4,8.6-16.4,16.6-25.1,24.4c-0.2,0.2-0.4,0.3-0.5,0.5 c-8.6,8.6-7,17-5.2,22.7c0.1,0.3,0.2,0.6,0.3,0.9c7.1,17.2,17.1,33.4,32.3,52.7l0.1,0.1c27.6,34,56.7,60.5,88.8,80.8 c4.1,2.6,8.3,4.7,12.3,6.7c3.6,1.8,7,3.5,9.9,5.3c0.4,0.2,0.8,0.5,1.2,0.7c3.4,1.7,6.6,2.5,9.9,2.5c8.3,0,13.5-5.2,15.2-6.9 l34.2-34.2c3.4-3.4,8.8-7.5,15.1-7.5c6.2,0,11.3,3.9,14.4,7.3c0.1,0.1,0.1,0.1,0.2,0.2l55.1,55.1 C420.456,377.706,420.456,388.206,410.256,398.806z"></path>{" "}
                            <path d="M256.056,112.706c26.2,4.4,50,16.8,69,35.8s31.3,42.8,35.8,69c1.1,6.6,6.8,11.2,13.3,11.2c0.8,0,1.5-0.1,2.3-0.2 c7.4-1.2,12.3-8.2,11.1-15.6c-5.4-31.7-20.4-60.6-43.3-83.5s-51.8-37.9-83.5-43.3c-7.4-1.2-14.3,3.7-15.6,11 S248.656,111.506,256.056,112.706z"></path>{" "}
                            <path d="M473.256,209.006c-8.9-52.2-33.5-99.7-71.3-137.5s-85.3-62.4-137.5-71.3c-7.3-1.3-14.2,3.7-15.5,11 c-1.2,7.4,3.7,14.3,11.1,15.6c46.6,7.9,89.1,30,122.9,63.7c33.8,33.8,55.8,76.3,63.7,122.9c1.1,6.6,6.8,11.2,13.3,11.2 c0.8,0,1.5-0.1,2.3-0.2C469.556,223.306,474.556,216.306,473.256,209.006z"></path>{" "}
                          </g>{" "}
                        </g>{" "}
                      </g>
                    </svg>
                  </div>
                  <p className="translate-x-2 text-base ms-2">Give Us A Call</p>
                </a>
              </button>
            </div>
          )}
          {/* Modal */}
          {isOpen && (
            <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center px-4">
              <div className="bg-white p-6 rounded-lg w-full max-w-4xl relative">
                <button
                  onClick={() => setIsOpen(false)}
                  className="absolute top-2 right-4 text-primaryDark hover:text-red-500 text-2xl"
                >
                  &times;
                </button>

                <h2 className="text-2xl font-bold mb-6">Request a Quote</h2>

                <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col space-y-4">
                    <input
                      type="text"
                      placeholder="Your Name"
                      className="border border-gray-300 rounded-md p-3"
                    />
                    <input
                      type="email"
                      placeholder="Email Address"
                      className="border border-gray-300 rounded-md p-3"
                    />
                    <input
                      type="text"
                      placeholder="Phone Number"
                      className="border border-gray-300 rounded-md p-3"
                    />
                    <input
                      type="text"
                      placeholder="Company Name"
                      className="border border-gray-300 rounded-md p-3"
                    />
                    <input
                      type="file"
                      className="border border-gray-300 rounded-md p-3"
                    />
                  </div>

                  <div className="flex flex-col h-full">
                    <textarea
                      placeholder="Your Query"
                      className="border border-gray-300 rounded-md p-3 h-full resize-none"
                      rows={8}
                    ></textarea>
                  </div>
                </form>

                <div className="mt-6 text-right">
                  <button
                    type="submit"
                    className="bg-primaryBlue text-white px-6 py-2 rounded-md hover:bg-blue-700 transition"
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          )}

          {isMobileView && (
            <div className="flex justify-between ">
              <button
                className={`bg-white text-center w-48 rounded-md h-12 relative text-black text-xl font-semibold mx-20 ${
                  isScrolled ? "border border-primaryDark" : ""
                }`}
                type="button"
              >
                <a href="tel:+923218468477">
                  <div className="bg-primaryDark rounded-md h-10 w-1/4 flex items-center justify-center absolute left-1 top-[4px] group-hover:w-[184px] z-10 duration-500">
                    <svg
                      fill="#FFFFFF"
                      height="25px"
                      width="25px"
                      version="1.1"
                      id="Capa_1"
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 473.806 473.806"
                    >
                      <g id="SVGRepo_bgCarrier" strokeWidth="0"></g>
                      <g
                        id="SVGRepo_tracerCarrier"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      ></g>
                      <g id="SVGRepo_iconCarrier">
                        {" "}
                        <g>
                          {" "}
                          <g>
                            {" "}
                            <path d="M374.456,293.506c-9.7-10.1-21.4-15.5-33.8-15.5c-12.3,0-24.1,5.3-34.2,15.4l-31.6,31.5c-2.6-1.4-5.2-2.7-7.7-4 c-3.6-1.8-7-3.5-9.9-5.3c-29.6-18.8-56.5-43.3-82.3-75c-12.5-15.8-20.9-29.1-27-42.6c8.2-7.5,15.8-15.3,23.2-22.8 c2.8-2.8,5.6-5.7,8.4-8.5c21-21,21-48.2,0-69.2l-27.3-27.3c-3.1-3.1-6.3-6.3-9.3-9.5c-6-6.2-12.3-12.6-18.8-18.6 c-9.7-9.6-21.3-14.7-33.5-14.7s-24,5.1-34,14.7c-0.1,0.1-0.1,0.1-0.2,0.2l-34,34.3c-12.8,12.8-20.1,28.4-21.7,46.5 c-2.4,29.2,6.2,56.4,12.8,74.2c16.2,43.7,40.4,84.2,76.5,127.6c43.8,52.3,96.5,93.6,156.7,122.7c23,10.9,53.7,23.8,88,26 c2.1,0.1,4.3,0.2,6.3,0.2c23.1,0,42.5-8.3,57.7-24.8c0.1-0.2,0.3-0.3,0.4-0.5c5.2-6.3,11.2-12,17.5-18.1c4.3-4.1,8.7-8.4,13-12.9 c9.9-10.3,15.1-22.3,15.1-34.6c0-12.4-5.3-24.3-15.4-34.3L374.456,293.506z M410.256,398.806 C410.156,398.806,410.156,398.906,410.256,398.806c-3.9,4.2-7.9,8-12.2,12.2c-6.5,6.2-13.1,12.7-19.3,20 c-10.1,10.8-22,15.9-37.6,15.9c-1.5,0-3.1,0-4.6-0.1c-29.7-1.9-57.3-13.5-78-23.4c-56.6-27.4-106.3-66.3-147.6-115.6 c-34.1-41.1-56.9-79.1-72-119.9c-9.3-24.9-12.7-44.3-11.2-62.6c1-11.7,5.5-21.4,13.8-29.7l34.1-34.1c4.9-4.6,10.1-7.1,15.2-7.1 c6.3,0,11.4,3.8,14.6,7c0.1,0.1,0.2,0.2,0.3,0.3c6.1,5.7,11.9,11.6,18,17.9c3.1,3.2,6.3,6.4,9.5,9.7l27.3,27.3 c10.6,10.6,10.6,20.4,0,31c-2.9,2.9-5.7,5.8-8.6,8.6c-8.4,8.6-16.4,16.6-25.1,24.4c-0.2,0.2-0.4,0.3-0.5,0.5 c-8.6,8.6-7,17-5.2,22.7c0.1,0.3,0.2,0.6,0.3,0.9c7.1,17.2,17.1,33.4,32.3,52.7l0.1,0.1c27.6,34,56.7,60.5,88.8,80.8 c4.1,2.6,8.3,4.7,12.3,6.7c3.6,1.8,7,3.5,9.9,5.3c0.4,0.2,0.8,0.5,1.2,0.7c3.4,1.7,6.6,2.5,9.9,2.5c8.3,0,13.5-5.2,15.2-6.9 l34.2-34.2c3.4-3.4,8.8-7.5,15.1-7.5c6.2,0,11.3,3.9,14.4,7.3c0.1,0.1,0.1,0.1,0.2,0.2l55.1,55.1 C420.456,377.706,420.456,388.206,410.256,398.806z"></path>{" "}
                            <path d="M256.056,112.706c26.2,4.4,50,16.8,69,35.8s31.3,42.8,35.8,69c1.1,6.6,6.8,11.2,13.3,11.2c0.8,0,1.5-0.1,2.3-0.2 c7.4-1.2,12.3-8.2,11.1-15.6c-5.4-31.7-20.4-60.6-43.3-83.5s-51.8-37.9-83.5-43.3c-7.4-1.2-14.3,3.7-15.6,11 S248.656,111.506,256.056,112.706z"></path>{" "}
                            <path d="M473.256,209.006c-8.9-52.2-33.5-99.7-71.3-137.5s-85.3-62.4-137.5-71.3c-7.3-1.3-14.2,3.7-15.5,11 c-1.2,7.4,3.7,14.3,11.1,15.6c46.6,7.9,89.1,30,122.9,63.7c33.8,33.8,55.8,76.3,63.7,122.9c1.1,6.6,6.8,11.2,13.3,11.2 c0.8,0,1.5-0.1,2.3-0.2C469.556,223.306,474.556,216.306,473.256,209.006z"></path>{" "}
                          </g>{" "}
                        </g>{" "}
                      </g>
                    </svg>
                  </div>
                  <p className="translate-x-2 text-base ms-2">Give Us A Call</p>
                </a>
              </button>
              <button className="mobile-menu-toggle" onClick={toggleMenu}>
                <AlignRight
                  size={30}
                  className={`${isScrolled ? "text-black" : "text-white"}`}
                />
              </button>
            </div>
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
              <Link
                href="/about"
                className="block px-4 py-2"
                onClick={toggleMenu}
              >
                About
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
              <Link
                href="/contact"
                className="block px-4 py-2"
                onClick={toggleMenu}
              >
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
