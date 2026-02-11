"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AlignLeft, ChevronDown, ChevronRight } from "lucide-react";
import { CgClose } from "react-icons/cg";
import "./navbar.scss";

// Types
interface NavItem {
  label: string;
  href: string;
}

interface ProductCategory {
  name: string;
  href: string;
}

interface ActionButtonProps {
  href: string;
  text: string;
  icon: React.ReactNode;
  bgColor: string;
  isScrolled: boolean;
  compact?: boolean;
}

// Constants
const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
];

const PRODUCT_CATEGORIES: ProductCategory[] = [
  { name: "Transmitters", href: "/products/transmitters" },
  { name: "Gauges", href: "/products/gauges" },
  { name: "Valves", href: "/products/valves" },
  { name: "Positioners", href: "/products/positioners" },
  { name: "RTDs & Thermocouples", href: "/products/rtds-&-thermocouples" },
  { name: "Flow Meters", href: "/products/flow-meters" },
  {
    name: "Indicators & Controllers",
    href: "/products/indicators-&-controllers",
  },
  // { name: "Temperature Sensors", href: "/products/temperature-sensors" },
  // { name: "Level Sensors", href: "/products/level-sensors" },
  // { name: "Pressure Switches", href: "/products/pressure-switches" },
  // { name: "Signal Converters", href: "/products/signal-converters" },
];

const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1200,
  large: 1400,
} as const;

// Custom Hooks
const useResponsive = () => {
  const [screenSize, setScreenSize] = useState({
    width: 0,
    isMobile: false,
    isTablet: false,
    isDesktop: false,
    isLarge: false,
  });

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      setScreenSize({
        width,
        isMobile: width <= BREAKPOINTS.mobile,
        isTablet: width > BREAKPOINTS.mobile && width <= BREAKPOINTS.tablet,
        isDesktop: width > BREAKPOINTS.tablet && width <= BREAKPOINTS.desktop,
        isLarge: width > BREAKPOINTS.desktop,
      });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return screenSize;
};
const useScrollPosition = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { isScrolled };
};

// Icon Components
const PhoneIcon: React.FC<{ size?: number }> = ({ size = 23 }) => (
  <svg
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 473.806 473.806"
    className="shrink-0"
  >
    <path d="M374.456,293.506c-9.7-10.1-21.4-15.5-33.8-15.5c-12.3,0-24.1,5.3-34.2,15.4l-31.6,31.5c-2.6-1.4-5.2-2.7-7.7-4 c-3.6-1.8-7-3.5-9.9-5.3c-29.6-18.8-56.5-43.3-82.3-75c-12.5-15.8-20.9-29.1-27-42.6c8.2-7.5,15.8-15.3,23.2-22.8 c2.8-2.8,5.6-5.7,8.4-8.5c21-21,21-48.2,0-69.2l-27.3-27.3c-3.1-3.1-6.3-6.3-9.3-9.5c-6-6.2-12.3-12.6-18.8-18.6 c-9.7-9.6-21.3-14.7-33.5-14.7s-24,5.1-34,14.7c-0.1,0.1-0.1,0.1-0.2,0.2l-34,34.3c-12.8,12.8-20.1,28.4-21.7,46.5 c-2.4,29.2,6.2,56.4,12.8,74.2c16.2,43.7,40.4,84.2,76.5,127.6c43.8,52.3,96.5,93.6,156.7,122.7c23,10.9,53.7,23.8,88,26 c2.1,0.1,4.3,0.2,6.3,0.2c23.1,0,42.5-8.3,57.7-24.8c0.1-0.2,0.3-0.3,0.4-0.5c5.2-6.3,11.2-12,17.5-18.1c4.3-4.1,8.7-8.4,13-12.9 c9.9-10.3,15.1-22.3,15.1-34.6c0-12.4-5.3-24.3-15.4-34.3L374.456,293.506z" />
  </svg>
);

const EmailIcon: React.FC<{ size?: number }> = ({ size = 25 }) => (
  <svg
    fill="currentColor"
    height={size}
    width={size}
    viewBox="0 0 483.3 483.3"
    className="shrink-0"
  >
    <path d="M424.3,57.75H59.1c-32.6,0-59.1,26.5-59.1,59.1v249.6c0,32.6,26.5,59.1,59.1,59.1h365.1c32.6,0,59.1-26.5,59.1-59.1 v-249.5C483.4,84.35,456.9,57.75,424.3,57.75z M456.4,366.45c0,17.7-14.4,32.1-32.1,32.1H59.1c-17.7,0-32.1-14.4-32.1-32.1v-249.5 c0-17.7,14.4-32.1,32.1-32.1h365.1c17.7,0,32.1,14.4,32.1,32.1v249.5H456.4z" />
    <path d="M304.8,238.55l118.2-106c5.5-5,6-13.5,1-19.1c-5-5.5-13.5-6-19.1-1l-163,146.3l-31.8-28.4c-0.1-0.1-0.2-0.2-0.2-0.3 c-0.7-0.7-1.4-1.3-2.2-1.9L78.3,112.35c-5.6-5-14.1-4.5-19.1,1.1c-5,5.6-4.5,14.1,1.1,19.1l119.6,106.9L60.8,350.95 c-5.4,5.1-5.7,13.6-0.6,19.1c2.7,2.8,6.3,4.3,9.9,4.3c3.3,0,6.6-1.2,9.2-3.6l120.9-113.1l32.8,29.3c2.6,2.3,5.8,3.4,9,3.4 c3.2,0,6.5-1.2,9-3.5l33.7-30.2l120.2,114.2c2.6,2.5,6,3.7,9.3,3.7c3.6,0,7.1-1.4,9.8-4.2c5.1-5.4,4.9-14-0.5-19.1L304.8,238.55z" />
  </svg>
);

// Action Button Component with Responsive Design
const ActionButton: React.FC<ActionButtonProps> = ({
  href,
  text,
  icon,
  bgColor,
  isScrolled,
  compact = false,
}) => {
  const buttonClasses = useMemo(() => {
    const baseClasses =
      "bg-white text-center rounded-full h-12 relative text-black font-semibold group transition-all duration-300 hover:shadow-lg";
    const borderClass = isScrolled ? "border border-gray-300" : "";
    const sizeClasses = compact ? "w-32 text-sm" : "w-36 xl:w-44 text-base";

    return `${baseClasses} ${borderClass} ${sizeClasses}`;
  }, [isScrolled, compact]);

  const iconContainerClasses = useMemo(() => {
    const baseClasses = `${bgColor} rounded-full h-10 flex items-center justify-center absolute left-1 top-[4px] z-10 transition-all duration-500 text-white`;
    const sizeClasses = compact
      ? "w-10 group-hover:w-[120px]"
      : "w-10 group-hover:w-[136px] xl:group-hover:w-[166px]";

    return `${baseClasses} ${sizeClasses}`;
  }, [bgColor, compact]);

  const textClasses = useMemo(() => {
    return compact ? "translate-x-1 text-xs" : "translate-x-2";
  }, [compact]);

  return (
    <Link href={href} className="block shrink-0 text-sm">
      <button className={buttonClasses} type="button">
        <div className={iconContainerClasses}>{icon}</div>
        <p className={textClasses}>{text}</p>
      </button>
    </Link>
  );
};

// Mega Menu Component
const MegaMenu: React.FC<{
  isOpen: boolean;
  products: ProductCategory[];
}> = ({ isOpen, products }) => {
  const { leftColumn, rightColumn } = useMemo(() => {
    const midPoint = Math.ceil(products.length / 2);
    return {
      leftColumn: products.slice(0, midPoint),
      rightColumn: products.slice(midPoint),
    };
  }, [products]);

  return (
    <div
      className={`absolute -left-3/4 mt-2 bg-gray-100 shadow-xl border border-gray-200 rounded-md py-6 px-6 min-w-[500px] z-50 transform transition-all duration-300 ${
        isOpen
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 -translate-y-2 pointer-events-none"
      }`}
    >
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          {leftColumn.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center justify-between gap-1 px-3 py-2 bg-white rounded-md text-black hover:text-primaryBlue transition-colors duration-200"
            >
              <span className="truncate">{item.name}</span>
              <ChevronRight size={15} className="text-primaryBlue shrink-0" />
            </Link>
          ))}
        </div>
        <div className="space-y-2">
          {rightColumn.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="flex items-center justify-between gap-1 px-3 py-2 bg-white rounded-md text-black hover:text-primaryBlue transition-colors duration-200"
            >
              <span className="truncate">{item.name}</span>
              <ChevronRight size={15} className="text-primaryBlue shrink-0" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

// Desktop Navigation Component
const DesktopNav: React.FC<{
  navItems: NavItem[];
  pathname: string;
  isScrolled: boolean;
  isMegaMenuOpen: boolean;
  onMegaMenuEnter: () => void;
  onMegaMenuLeave: () => void;
}> = ({
  navItems,
  pathname,
  isScrolled,
  isMegaMenuOpen,
  onMegaMenuEnter,
  onMegaMenuLeave,
}) => {
  const getLinkClasses = useCallback(
    (href: string) => {
      // Make "Services" active for any /service or /services or their subpages
      const isActive =
        href === "/services"
          ? pathname === "/services" || pathname.startsWith("/service/")
          : pathname === href;
      return `inline-block px-4 py-2 rounded-full transition-colors duration-300 ${
        isActive
          ? "bg-primaryBlue text-white"
          : isScrolled || pathname === "/about"
          ? "text-black hover:text-primaryBlue"
          : "text-black hover:text-gray-200"
      }`;
    },
    [pathname, isScrolled]
  );

  const getUnderlineClasses = useCallback(
    (href: string) => {
      const isActive = pathname === href;
      return `absolute left-0 -bottom-1 w-full h-[2px] bg-primaryBlue transition-transform duration-300 ${
        isActive ? "scale-x-100 opacity-0" : "scale-x-0 group-hover:scale-x-100"
      }`;
    },
    [pathname]
  );

  return (
    <div className="nav-links">
      <ul className="nav-menu">
        {navItems.map(({ label, href }, ) => (
          <React.Fragment key={label}>
            <li className="relative group">
              <Link href={href} className={getLinkClasses(href)}>
                {label}
              </Link>
              <span className={getUnderlineClasses(href)}></span>
            </li>
            {/* Insert Products link after Services */}
            {label === "Services" && (
              <li
                className={`relative group ${
                  isScrolled || pathname === "/about"
                    ? "text-black"
                    : "text-black"
                }`}
                onMouseEnter={onMegaMenuEnter}
                onMouseLeave={onMegaMenuLeave}
              >
                <Link
                  href="/products"
                  className={`pt-2 flex items-center gap-1 rounded-full transition-colors px-4 py-2 ${
                    pathname.startsWith("/products")
                      ? "bg-primaryBlue text-white"
                      : isScrolled || pathname === "/about"
                      ? "text-black hover:text-primaryBlue"
                      : "text-black hover:text-gray-200"
                  }`}
                  aria-expanded={isMegaMenuOpen}
                >
                  Products <ChevronDown size={20} />
                </Link>
                <span
                  className={`absolute left-0 -bottom-1 w-full h-[2px] bg-transparent transition-transform duration-300 ${
                    pathname.startsWith("/products")
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100"
                  }`}
                ></span>
                <MegaMenu
                  isOpen={isMegaMenuOpen}
                  products={PRODUCT_CATEGORIES}
                />
              </li>
            )}
          </React.Fragment>
        ))}
      </ul>
    </div>
  );
};

// Mobile Header Component
const MobileHeader: React.FC<{
  onMenuToggle: () => void;
}> = ({ onMenuToggle }) => (
  <div className="flex items-center justify-between py-2 px-2 bg-white shadow-md fixed top-0 left-0 w-full z-50">
    <button
      className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
      onClick={onMenuToggle}
      aria-label="Open menu"
    >
      <AlignLeft size={28} className="text-primaryBlue" />
    </button>

    <Link href="/" className="flex-1 flex justify-center">
      <Image
        src="/assets/images/logo.svg"
        alt="AHE Logo"
        width={60}
        height={60}
        className="h-12 w-auto"
        priority
      />
    </Link>

    <a
      href="tel:+923218468477"
      className="p-2 hover:scale-105 transition-transform"
      aria-label="Call us"
    >
      <div className="bg-primaryBlue text-white rounded-full h-10 w-10 flex items-center justify-center shadow-md">
        <PhoneIcon size={20} />
      </div>
    </a>
  </div>
);

// Mobile Drawer Component
const MobileDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  navItems: NavItem[];
  products: ProductCategory[];
}> = ({ isOpen, onClose, navItems, products }) => {
  const [isProductsOpen, setIsProductsOpen] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setIsProductsOpen(false);
    }
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black bg-opacity-40 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed top-0 left-0 z-[150] transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } bg-white w-80 max-w-[90vw] h-screen shadow-xl overflow-y-auto`}
      >
        <div className="p-6 pt-16">
          <button
            className="absolute top-4 right-4 text-2xl text-primaryBlue hover:text-red-500 hover:scale-110 transition-all p-1"
            onClick={onClose}
            aria-label="Close menu"
          >
            <CgClose />
          </button>

          <nav>
            <ul className="space-y-1 text-lg">
              {navItems.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="block py-3 px-2 hover:text-primaryBlue hover:bg-gray-50 rounded-lg transition-all"
                    onClick={onClose}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="my-6 border-t border-gray-200" />

            <div>
              <button
                className="w-full flex items-center justify-between font-bold text-primaryBlue py-3 px-2 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setIsProductsOpen((prev) => !prev)}
                aria-expanded={isProductsOpen}
                type="button"
              >
                Products
                <ChevronDown
                  className={`transition-transform duration-200 ${
                    isProductsOpen ? "rotate-180" : ""
                  }`}
                  size={20}
                />
              </button>

              <ul
                className={`transition-all duration-300 ease-out overflow-hidden ${
                  isProductsOpen
                    ? "max-h-96 opacity-100 mt-2"
                    : "max-h-0 opacity-0"
                }`}
              >
                {products.map((item) => (
                  <li key={item.name}>
                    <Link
                      href={item.href}
                      className="block py-2 px-4 text-gray-700 hover:text-primaryBlue hover:bg-gray-50 rounded-lg transition-all text-sm"
                      onClick={onClose}
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="my-6 border-t border-gray-200" />

            <div className="space-y-3">
              <a
                href="mailto:sales@ahengineeringservices.com"
                className="block bg-primaryBlue text-white rounded-full py-3 text-center font-semibold hover:bg-blue-700 active:scale-95 transition-all"
              >
                Get Quote
              </a>
              <a
                href="tel:+923218468477"
                className="block bg-primaryDark text-white rounded-full py-3 text-center font-semibold hover:bg-gray-800 active:scale-95 transition-all"
              >
                Call Us
              </a>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

// Main Navbar Component
const Navbar: React.FC = () => {
  const { isMobile, isTablet, width } = useResponsive();
  const { isScrolled } = useScrollPosition();
  const pathname = usePathname();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);

  const toggleMenu = useCallback(() => {
    setIsMenuOpen((prev) => !prev);
  }, []);

  const handleMegaMenuEnter = useCallback(() => {
    if (!isMobile) {
      setIsMegaMenuOpen(true);
    }
  }, [isMobile]);

  const handleMegaMenuLeave = useCallback(() => {
    setIsMegaMenuOpen(false);
  }, []);

  // Determine if buttons should be compact based on screen size
  const shouldUseCompactButtons = useMemo(() => {
    return isTablet || (width > BREAKPOINTS.mobile && width < 1200);
  }, [isTablet, width]);

  const applyScrolled = isScrolled || pathname === "/about";

  return (
    <nav
      className={`navbar ${applyScrolled ? "scrolled" : ""} ${
        isMenuOpen ? "menu-open" : ""
      }`}
    >
      <div className="parentDiv">
        <div className="container mx-auto px-2 md:px-4 lg:px-6">
          {/* Logo */}
          <Link href="/" className="logo">
            <Image
              src="/assets/images/logo.svg"
              alt="AHE Logo"
              width={80}
              height={80}
              className={
                isScrolled ? "small-logo" : "min-w-[120px] flex-shrink-0"
              }
              priority
            />
          </Link>

          {/* Desktop Navigation */}
          {width > BREAKPOINTS.tablet && (
            <>
              <DesktopNav
                navItems={NAV_ITEMS}
                pathname={pathname}
                isScrolled={isScrolled}
                isMegaMenuOpen={isMegaMenuOpen}
                onMegaMenuEnter={handleMegaMenuEnter}
                onMegaMenuLeave={handleMegaMenuLeave}
              />

              <div className="nav-buttons flex items-center gap-2 lg:gap-3 shrink-0">
                <ActionButton
                  href="mailto:sales@ahengineeringservices.com"
                  text="Get Quote"
                  icon={<EmailIcon size={shouldUseCompactButtons ? 20 : 25} />}
                  bgColor="bg-primaryBlue"
                  isScrolled={isScrolled}
                  compact={shouldUseCompactButtons}
                />
                <ActionButton
                  href="tel:+923218468477"
                  text={shouldUseCompactButtons ? "Call Us" : "Call Us"}
                  icon={<PhoneIcon size={shouldUseCompactButtons ? 20 : 23} />}
                  bgColor="bg-primaryDark"
                  isScrolled={isScrolled}
                  compact={shouldUseCompactButtons}
                />
              </div>
            </>
          )}

          {/* Mobile Navigation */}
          {width <= BREAKPOINTS.tablet && (
            <>
              <MobileHeader onMenuToggle={toggleMenu} />
              <MobileDrawer
                isOpen={isMenuOpen}
                onClose={toggleMenu}
                navItems={NAV_ITEMS}
                products={PRODUCT_CATEGORIES}
              />
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
