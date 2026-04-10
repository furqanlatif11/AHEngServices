"use client";
import React, { useState, useEffect, useCallback, useMemo } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { AlignLeft, ChevronDown, ChevronRight, Mail, Phone, X } from "lucide-react";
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

// Constants
const SCROLL_THRESHOLD = 50;
const MOBILE_BREAKPOINT = 768;
const TABLET_BREAKPOINT = 1024;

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
];

// Custom Hooks
const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= MOBILE_BREAKPOINT);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
};

const useIsScrolled = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return isScrolled;
};

// Action Button Component
const ActionButton: React.FC<{
  href: string;
  text: string;
  icon: React.ReactNode;
  bgColor: string;
  isScrolled: boolean;
}> = ({ href, text, icon, bgColor, isScrolled }) => {
  return (
    <Link href={href} className="block shrink-0 text-sm">
      <button 
        className={`bg-white text-center rounded-full h-12 relative text-black font-semibold group transition-all duration-300 hover:shadow-lg w-36 xl:w-44 text-base ${
          isScrolled ? "border border-gray-300" : ""
        }`}
        type="button"
      >
        <div className={`${bgColor} rounded-full h-10 flex items-center justify-center absolute left-1 top-[4px] z-10 transition-all duration-500 text-white w-10 group-hover:w-[136px] xl:group-hover:w-[166px]`}>
          {icon}
        </div>
        <p className="translate-x-2">{text}</p>
      </button>
    </Link>
  );
};

// Mega Menu Component
const MegaMenu: React.FC<{
  isOpen: boolean;
  products: ProductCategory[];
}> = ({ isOpen, products }) => {
  const midPoint = Math.ceil(products.length / 2);
  const leftColumn = products.slice(0, midPoint);
  const rightColumn = products.slice(midPoint);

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
  const isServiceActive = pathname === "/services" || pathname.startsWith("/service/");
  const isProductActive = pathname.startsWith("/products");
  const isLightTheme = !isScrolled && pathname !== "/about";

  const getLinkClasses = (href: string) => {
    const isActive = isServiceActive ? href === "/services" : pathname === href;
    const baseClasses = "inline-block px-4 py-2 rounded-full transition-colors duration-300";
    const activeClass = isActive ? "bg-primaryBlue text-white" : "";
    const hoverClass = isActive 
      ? "" 
      : isLightTheme 
        ? "text-black hover:text-primaryBlue" 
        : "text-black hover:text-primaryBlue";

    return `${baseClasses} ${activeClass} ${hoverClass}`;
  };

  return (
    <div className="nav-links">
      <ul className="nav-menu">
        {navItems.map(({ label, href }) => (
          <React.Fragment key={label}>
            <li className="relative group">
              <Link href={href} className={getLinkClasses(href)}>
                {label}
              </Link>
            </li>
            {label === "Services" && (
              <li
                className="relative group text-black"
                onMouseEnter={onMegaMenuEnter}
                onMouseLeave={onMegaMenuLeave}
              >
                <Link
                  href="/products"
                  className={`pt-2 flex items-center gap-1 rounded-full transition-colors px-4 py-2 ${
                    isProductActive
                      ? "bg-primaryBlue text-white"
                      : isLightTheme 
                        ? "text-black hover:text-primaryBlue" 
                        : "text-black hover:text-primaryBlue"
                  }`}
                  aria-expanded={isMegaMenuOpen}
                >
                  Products <ChevronDown size={20} />
                </Link>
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
      aria-label="Toggle navigation menu"
      type="button"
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
        <Phone size={20} />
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
    // Manage body scroll lock
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    // Handle escape key
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <div
        className={`fixed top-0 left-0 z-[150] transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } bg-white w-80 max-w-[90vw] h-screen shadow-xl overflow-y-auto`}
        role="navigation"
        aria-label="Mobile menu"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100 sticky top-0 bg-white z-10">
          <span className="text-sm font-semibold text-gray-900">Menu</span>
          <button
            className="p-2 text-gray-500 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
            onClick={onClose}
            aria-label="Close menu"
            type="button"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation Content */}
        <nav className="px-4 py-6">
          {/* Main Navigation Links */}
          <ul className="space-y-2">
            {navItems.map(({ label, href }) => (
              <li key={label}>
                <Link
                  href={href}
                  className="block px-4 py-2.5 text-gray-900 hover:text-primaryBlue hover:bg-blue-50 rounded-lg transition-colors font-medium text-sm"
                  onClick={onClose}
                >
                  {label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Products Section */}
          <div className="mt-6 pt-6 border-t border-gray-100">
            <button
              className="w-full flex items-center justify-between px-4 py-2.5 text-gray-900 hover:text-primaryBlue hover:bg-blue-50 rounded-lg transition-colors font-medium text-sm"
              onClick={() => setIsProductsOpen((prev) => !prev)}
              aria-expanded={isProductsOpen}
              type="button"
            >
              Products
              <ChevronDown
                className={`transition-transform duration-200 shrink-0 text-primaryBlue ${
                  isProductsOpen ? "rotate-180" : ""
                }`}
                size={18}
              />
            </button>

            {/* Product Items */}
            <ul
              className={`transition-all duration-300 overflow-hidden ${
                isProductsOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
            >
              {products.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block px-8 py-2 text-gray-600 hover:text-primaryBlue transition-colors text-sm"
                    onClick={onClose}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Action Buttons */}
          <div className="mt-8 pt-6 border-t border-gray-100 space-y-2">
            <a
              href="mailto:sales@ahengineeringservices.com"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primaryBlue text-white rounded-lg font-medium text-sm hover:bg-blue-700 active:scale-95 transition-all"
            >
              <Mail size={16} />
              Get Quote
            </a>
            <a
              href="tel:+923218468477"
              className="flex items-center justify-center gap-2 px-4 py-2.5 bg-primaryDark text-white rounded-lg font-medium text-sm hover:bg-gray-800 active:scale-95 transition-all"
            >
              <Phone size={16} />
              Call Us
            </a>
          </div>
        </nav>
      </div>
    </>
  );
};

// Main Navbar Component
const Navbar: React.FC = () => {
  const isMobile = useIsMobile();
  const isScrolled = useIsScrolled();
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

  const shouldShowScrolledEffect = isScrolled || pathname === "/about";
  const isDesktop = !isMobile;

  return (
    <nav
      className={`navbar ${shouldShowScrolledEffect ? "scrolled" : ""} ${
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
          {isDesktop && (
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
                  icon={<Mail size={25} />}
                  bgColor="bg-primaryBlue"
                  isScrolled={isScrolled}
                />
                <ActionButton
                  href="tel:+923218468477"
                  text="Call Us"
                  icon={<Phone size={23} />}
                  bgColor="bg-primaryDark"
                  isScrolled={isScrolled}
                />
              </div>
            </>
          )}

          {/* Mobile Navigation */}
          {!isDesktop && (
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
