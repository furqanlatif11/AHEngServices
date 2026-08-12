"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AlignLeft,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Facebook,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  X,
  Youtube,
} from "lucide-react";

/* ─── Types ──────────────────────────────────────────────────────────────── */

interface NavChild {
  label: string;
  href: string;
  description?: string;
  image?: string;
}

interface NavItem {
  label: string;
  href: string;
  children?: NavChild[];
  /** Render the panel as a wide 2-column card grid with thumbnails. */
  mega?: boolean;
}

/* ─── Brand tokens ───────────────────────────────────────────────────────── */
/* Change these four values to re-skin the whole navbar. */

const THEME = {
  "--nav-navy": "#0B2A4A",
  "--nav-blue": "#1C6FB5",
  "--nav-blue-dark": "#155A94",
  "--nav-ink": "#1F2937",
} as React.CSSProperties;

/* ─── Content ────────────────────────────────────────────────────────────── */

const CONTACT = {
  location: "Lahore, Pakistan",
  phone: "+92 321 8468477",
  phoneHref: "tel:+923218468477",
  email: "sales@ahengineeringservices.com",
};

const SOCIALS = [
  { label: "Facebook", href: "https://www.facebook.com", Icon: Facebook },
];

const PRODUCT_CATEGORIES: NavChild[] = [
  {
    label: "Transmitters",
    href: "/products/transmitters",
    image: "/assets/images/LT_navImage.png",
    description: "Pressure, level & temperature",
  },
  {
    label: "Gauges",
    href: "/products/gauges",
    image: "/assets/images/GUG_navImage.png",
    description: "Pressure & differential gauges",
  },
  {
    label: "Valves",
    href: "/products/valves",
    image: "/assets/images/CV_navImage.png",
    description: "Control, ball & safety relief",
  },
  {
    label: "Positioners",
    href: "/products/positioners",
    image: "/assets/images/PS_navImage.png",
    description: "Pneumatic & electro-pneumatic",
  },
  {
    label: "RTDs & Thermocouples",
    href: "/products/rtds-&-thermocouples",
    image: "/assets/images/products/rtds.jpg",
    description: "Temperature sensing elements",
  },
  {
    label: "Flow Meters",
    href: "/products/flow-meters",
    image: "/assets/images/FM_navImage.png",
    description: "Magnetic, vortex & mass flow",
  },
  {
    label: "Indicators & Controllers",
    href: "/products/indicators-&-controllers",
    image: "/assets/images/CT_navImage.png",
    description: "Display & PID controllers",
  },
];

const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "Calibration & Testing", href: "/service/calibration" },
      { label: "Installation & Commissioning", href: "/service/installation" },
      { label: "Preventive Maintenance", href: "/service/maintenance" },
      { label: "Automation & Control", href: "/service/automation" },
      { label: "Spare Parts Supply", href: "/service/spare-parts" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Oil & Gas", href: "/industries/oil-gas" },
      { label: "Power Generation", href: "/industries/power" },
      { label: "Chemical & Petrochemical", href: "/industries/chemical" },
      { label: "Pharmaceutical", href: "/industries/pharmaceutical" },
      { label: "Food & Beverage", href: "/industries/food-beverage" },
      { label: "Water & Wastewater", href: "/industries/water" },
    ],
  },
  {
    label: "Products",
    href: "/products",
    mega: true,
    children: PRODUCT_CATEGORIES,
  },
  { label: "Projects", href: "/projects" },
  {
    label: "Contact Us",
    href: "/contact",
    children: [
      { label: "Request a Quote", href: "/contact#quote" },
      { label: "Technical Support", href: "/contact#support" },
      { label: "Our Office", href: "/contact#office" },
    ],
  },
];

/* ─── Helpers ────────────────────────────────────────────────────────────── */

const MOBILE_QUERY = "(max-width: 1200px)";
const HOVER_CLOSE_DELAY = 140;

const isActive = (pathname: string, item: NavItem) => {
  if (item.href === "/") return pathname === "/";
  if (pathname === item.href || pathname.startsWith(`${item.href}/`)) return true;
  return (item.children ?? []).some((c) => pathname.startsWith(c.href.split("#")[0]));
};

const useScrolled = (threshold = 16) => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [threshold]);
  return scrolled;
};

/* ─── Utility bar (desktop) ──────────────────────────────────────────────── */

const UtilityBar: React.FC<{ collapsed: boolean }> = ({ collapsed }) => (
  <div
    className={`overflow-hidden bg-[#071835] transition-[height,opacity] duration-300 ease-out motion-reduce:transition-none ${
      collapsed ? "h-0 opacity-0" : "h-[38px] opacity-100"
    }`}
  >
    <div className="mx-auto flex h-[38px] max-w-[1440px] items-center justify-between px-6 xl:px-10">
      <ul className="flex items-center gap-5 text-[12.5px] text-white/80 list-none m-0 p-0">
        <li className="flex items-center gap-2">
          <MapPin size={13} className="shrink-0 text-primaryBlue" />
          {CONTACT.location}
        </li>
        <li aria-hidden className="h-3.5 w-px bg-white/15" />
        <li>
          <a
            href={CONTACT.phoneHref}
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <Phone size={13} className="shrink-0 text-primaryBlue" />
            {CONTACT.phone}
          </a>
        </li>
        <li aria-hidden className="hidden h-3.5 w-px bg-white/15 lg:block" />
        <li className="hidden lg:block">
          <a
            href={`mailto:${CONTACT.email}`}
            className="flex items-center gap-2 transition-colors hover:text-white"
          >
            <Mail size={13} className="shrink-0 text-primaryBlue" />
            {CONTACT.email}
          </a>
        </li>
      </ul>

      <ul className="flex items-center gap-1 list-none m-0 p-0">
        {SOCIALS.map(({ label, href, Icon }) => (
          <li key={label}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-7 w-7 items-center justify-center rounded text-white/70 transition-colors hover:bg-white/10 hover:text-white"
            >
              <Icon size={14} />
            </a>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

/* ─── Dropdown panels ────────────────────────────────────────────────────── */

const panelState = (open: boolean) =>
  open
    ? "visible opacity-100 translate-y-0"
    : "invisible opacity-0 -translate-y-1 pointer-events-none";

const Dropdown: React.FC<{ items: NavChild[]; open: boolean }> = ({ items, open }) => (
  <div
    className={`absolute left-1/2 top-full z-10 w-[268px] -translate-x-1/2  transition-all duration-200 ease-out motion-reduce:transition-none ${panelState(
      open
    )}`}
  >
    <div className="rounded-xl border border-slate-100 bg-white p-2 shadow-[0_18px_44px_-12px_rgba(11,42,74,0.28)]">
      <ul role="menu" className="list-none m-0 p-0">
        {items.map((child) => (
          <li key={child.href}>
            <Link
              role="menuitem"
              href={child.href}
              className="flex items-center justify-between gap-2 rounded-lg px-3 py-2.5 text-[13.5px] font-medium text-slate-600 transition-colors hover:bg-[var(--nav-blue)]/8 hover:text-[var(--nav-blue)] focus-visible:bg-[var(--nav-blue)]/8 focus-visible:text-[var(--nav-blue)] focus-visible:outline-none"
            >
              {child.label}
              <ChevronRight size={13} className="shrink-0 opacity-0 transition-opacity group-hover:opacity-100" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </div>
);

const MegaMenu: React.FC<{ items: NavChild[]; open: boolean }> = ({ items, open }) => (
  <div
    className={`absolute left-1/2 top-full z-10 w-[min(680px,calc(100vw-3rem))] -translate-x-1/2  transition-all duration-200 ease-out motion-reduce:transition-none ${panelState(
      open
    )}`}
  >
    <div className="rounded-2xl border border-slate-100 bg-white p-4 shadow-[0_24px_60px_-16px_rgba(11,42,74,0.32)]">
      <p className="mb-3 px-1 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-slate-400">
        Product categories
      </p>

      <ul role="menu" className="grid grid-cols-2 gap-1.5 list-none m-0 p-0">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              role="menuitem"
              href={item.href}
              className="group flex items-center gap-3 rounded-xl p-2 transition-colors hover:bg-slate-50 focus-visible:bg-slate-50 focus-visible:outline-none"
            >
              <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-lg bg-slate-50 ring-1 ring-slate-100">
                {item.image ? (
                  <Image
                    src={item.image}
                    alt=""
                    fill
                    sizes="56px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                  />
                ) : null}
              </span>
              <span className="min-w-0">
                <span className="block truncate text-[13.5px] font-semibold text-slate-800 transition-colors group-hover:text-[var(--nav-blue)]">
                  {item.label}
                </span>
                {item.description && (
                  <span className="mt-0.5 block truncate text-[11.5px] text-slate-400">
                    {item.description}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-3 border-t border-slate-100 pt-3">
        <Link
          href="/products"
          className="flex w-full items-center justify-center gap-1.5 rounded-lg py-2 text-[12.5px] font-semibold text-primaryBlue transition-colors hover:bg-primaryBlue/8"
        >
          View all products
          <ChevronRight size={13} />
        </Link>
      </div>
    </div>
  </div>
);

/* ─── Desktop navigation ─────────────────────────────────────────────────── */

const DesktopNav: React.FC<{
  pathname: string;
  openIndex: number | null;
  onOpen: (i: number) => void;
  onCloseSoon: () => void;
  onCloseNow: () => void;
}> = ({ pathname, openIndex, onOpen, onCloseSoon, onCloseNow }) => (
  <nav aria-label="Main navigation" className="ml-auto h-full">
    <ul className="flex h-full items-center gap-2 list-none m-0 p-0">
      {NAV_ITEMS.map((item, i) => {
        const active = isActive(pathname, item);
        const hasChildren = !!item.children?.length;
        const open = hasChildren && openIndex === i;

        return (
          <li
            key={item.label}
            className="relative h-full"
            onMouseEnter={() => hasChildren && onOpen(i)}
            onMouseLeave={() => hasChildren && onCloseSoon()}
            onFocus={() => hasChildren && onOpen(i)}
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget as Node)) onCloseNow();
            }}
          >
            <Link
              href={item.href}
              aria-haspopup={hasChildren || undefined}
              aria-expanded={hasChildren ? open : undefined}
              aria-current={active ? "page" : undefined}
              className={`relative inline-flex h-full items-center gap-1 px-3.5 py-2 text-[14px] transition-colors duration-200 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-blue)]/40 ${
                active
                  ? "font-semibold text-primaryBlue"
                  : " text-black font-medium hover:text-primaryBlue"
              }`}
            >
              {item.label}
              {hasChildren && (
                <ChevronDown
                  size={13}
                  className={`shrink-0 transition-transform duration-200 motion-reduce:transition-none ${
                    open ? "rotate-180" : ""
                  }`}
                />
              )}
              <span
                aria-hidden
                className={`absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-primaryBlue transition-transform duration-200 origin-left motion-reduce:transition-none ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>

            {hasChildren &&
              (item.mega ? (
                <MegaMenu items={item.children!} open={open} />
              ) : (
                <Dropdown items={item.children!} open={open} />
              ))}
          </li>
        );
      })}
    </ul>
  </nav>
);

/* ─── Mobile drawer ──────────────────────────────────────────────────────── */

const MobileDrawer: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
}> = ({ isOpen, onClose, pathname }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) setOpenIndex(null);
    else closeRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  return (
    <>
      <div
        aria-hidden
        onClick={onClose}
        className={`fixed inset-0 z-[110] bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 motion-reduce:transition-none ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Navigation menu"
        className={`fixed left-0 top-0 z-[120] flex h-dvh w-[min(340px,88vw)] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-4">
          <Link href="/" onClick={onClose} aria-label="AH Engineering Services — Home">
            <Image src="/assets/images/logo.svg" alt="AHE" width={120} height={44} className="h-11 w-auto" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
          >
            <X size={19} />
          </button>
        </div>

        <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
          <ul className="flex flex-col gap-0.5 list-none m-0 p-0">
            {NAV_ITEMS.map((item, i) => {
              const active = isActive(pathname, item);
              const hasChildren = !!item.children?.length;
              const expanded = openIndex === i;

              return (
                <li key={item.label}>
                  <div
                    className={`flex items-center rounded-lg transition-colors ${
                      active ? "bg-secondaryBlue text-primaryBlue" : "hover:bg-slate-50"
                    }`}
                  >
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`flex-1 px-4 py-3 text-[14.5px] ${
                        active ? "font-semibold text-[var(--nav-blue)]" : "font-medium text-slate-800"
                      }`}
                    >
                      {item.label}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-label={`${expanded ? "Hide" : "Show"} ${item.label} links`}
                        onClick={() => setOpenIndex(expanded ? null : i)}
                        className="flex h-11 w-11 items-center justify-center rounded-lg text-primaryBlue transition-colors hover:text-[var(--nav-blue)]"
                      >
                        <ChevronDown
                          size={16}
                          className={`transition-transform duration-200 motion-reduce:transition-none ${
                            expanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {hasChildren && (
                    <div
                      className={`grid transition-[grid-template-rows] duration-300 ease-out motion-reduce:transition-none ${
                        expanded ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                      }`}
                    >
                      <ul className="min-h-0 overflow-hidden list-none m-0 p-0">
                        {item.children!.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              className="flex items-center gap-2 rounded-lg py-2.5 pl-8 pr-4 text-[13px] text-slate-500 transition-colors hover:bg-slate-50 hover:text-[var(--nav-blue)]"
                            >
                              <ChevronRight size={11}  className="shrink-0 text-primaryBlue" />
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="shrink-0 border-t border-slate-100 p-4">
          <Link
            href="/contact"
            onClick={onClose}
            className="flex items-center justify-center gap-2 rounded-lg bg-primaryBlue px-4 py-3 text-[14px] font-semibold text-white transition-colors hover:bg-secondaryBlue hover:text-primaryBlue"
          >
            Get a Quote
            <ArrowRight size={15} />
          </Link>

          <div className="mt-4 space-y-2 text-[12.5px] text-black">
            <a href={CONTACT.phoneHref} className="flex items-center gap-2 hover:text-[var(--nav-blue)]">
              <Phone size={13} className="text-primaryBlue" />
              {CONTACT.phone}
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex items-center gap-2 break-all hover:text-[var(--nav-blue)]"
            >
              <Mail size={13} className="shrink-0 text-primaryBlue" />
              {CONTACT.email}
            </a>
            <p className="flex items-center gap-2">
              <MapPin size={13} className="text-primaryBlue" />
              {CONTACT.location}
            </p>
          </div>

          <div className="mt-4 flex items-center gap-1.5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-md bg-slate-100 text-slate-500 transition-colors hover:bg-[var(--nav-blue)] hover:text-white"
              >
                <Icon size={14} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

/* ─── Navbar root ────────────────────────────────────────────────────────── */

/**
 * Fixed two-tier navbar.
 * Pass `overlay` on pages whose hero should sit underneath the bar
 * (the spacer is skipped in that case).
 */
const Navbar: React.FC<{ overlay?: boolean }> = ({ overlay = false }) => {
  const pathname = usePathname();
  const scrolled = useScrolled();

  const [menuOpen, setMenuOpen] = useState(false);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const openDropdown = useCallback((i: number) => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setOpenIndex(i);
  }, []);

  const closeDropdownSoon = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setOpenIndex(null), HOVER_CLOSE_DELAY);
  }, []);

  const closeDropdownNow = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    setOpenIndex(null);
  }, []);

  // Close everything on navigation.
  useEffect(() => {
    setOpenIndex(null);
    setMenuOpen(false);
  }, [pathname]);

  // Escape closes an open dropdown.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeDropdownNow();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [closeDropdownNow]);

  // Drawer must not survive a resize into the desktop layout.
  useEffect(() => {
    const mq = window.matchMedia(MOBILE_QUERY);
    const handler = (e: MediaQueryListEvent) => !e.matches && setMenuOpen(false);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  useEffect(() => () => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  }, []);

  return (
    <>
      {/* ── Desktop ─────────────────────────────────────────────────────── */}
      <header
        style={THEME}
        className="fixed inset-x-0 top-0 z-[100] max-[1200px]:hidden"
      >
        <UtilityBar collapsed={scrolled} />

        <div
          className={`bg-white transition-[height,box-shadow] duration-300 ease-out motion-reduce:transition-none ${
            scrolled
              ? "h-[66px] shadow-[0_4px_20px_-6px_rgba(11,42,74,0.16)]"
              : "h-[80px] shadow-[0_1px_0_rgba(15,23,42,0.07)]"
          }`}
        >
          <div className="mx-auto flex h-full max-w-[1440px] items-center gap-8 px-6 xl:px-10">
            <Link href="/" aria-label="AH Engineering Services — Home" className="shrink-0">
              <Image
                src="/assets/images/logo.svg"
                alt="AH Engineering Services"
                width={180}
                height={64}
                priority
                className={`w-auto transition-[height] duration-300 ease-out motion-reduce:transition-none ${
                  scrolled ? "h-[44px]" : "h-[56px]"
                }`}
              />
            </Link>

            <DesktopNav
              pathname={pathname}
              openIndex={openIndex}
              onOpen={openDropdown}
              onCloseSoon={closeDropdownSoon}
              onCloseNow={closeDropdownNow}
            />

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-primaryBlue px-5 py-2.5 text-[13.5px] font-semibold text-white transition-colors duration-200 hover:bg-[var(--nav-blue-dark)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--nav-blue)]/40 focus-visible:ring-offset-2"
            >
              Get a Quote
              <ArrowRight
                size={15}
                className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
              />
            </Link>
          </div>
        </div>
      </header>

      {/* ── Mobile ──────────────────────────────────────────────────────── */}
      <header
        style={THEME}
        className="fixed inset-x-0 top-0 z-[100] flex h-[62px] items-center justify-between border-b border-slate-100 bg-white px-3 shadow-sm min-[1201px]:hidden"
      >
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          aria-expanded={menuOpen}
          className="flex h-10 w-10 items-center justify-center rounded-lg text-[var(--nav-navy)] transition-colors hover:bg-slate-100"
        >
          <AlignLeft size={22} />
        </button>

        <Link href="/" aria-label="AH Engineering Services — Home">
          <Image
            src="/assets/images/logo.svg"
            alt="AH Engineering Services"
            width={140}
            height={44}
            priority
            className="h-[40px] w-auto"
          />
        </Link>

        <a
          href={CONTACT.phoneHref}
          aria-label={`Call ${CONTACT.phone}`}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-primaryBlue text-white transition-colors hover:bg-[var(--nav-blue-dark)]"
        >
          <Phone size={17} />
        </a>
      </header>

      <MobileDrawer isOpen={menuOpen} onClose={() => setMenuOpen(false)} pathname={pathname} />

      {/* Keeps page content clear of the fixed header. */}
      {!overlay && (
        <div aria-hidden className="min-[1201px]:h-[118px] max-[1200px]:h-[62px]" />
      )}
    </>
  );
};

export default Navbar;