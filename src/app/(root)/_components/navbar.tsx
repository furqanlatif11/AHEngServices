"use client";

import React, { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  AlignLeft,
  ArrowUpRight,
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Facebook,
  Mail,
  MapPin,
  Phone,
  X,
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
    image: "/assets/images/RTD_navImage.png",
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
      {
        label: "System Installation",
        href: "/service/installation",
        description: "Equipment setup and field connections",
      },
      {
        label: "Commissioning & Startup",
        href: "/service/commissioning",
        description: "Testing and startup support",
      },
      {
        label: "PLC & SCADA Systems",
        href: "/service/plc-programming",
        description: "Control logic and monitoring",
      },
      {
        label: "Instruments & Systems",
        href: "/service/instruments-and-systems",
        description: "Instrumentation and product selection",
      },
      {
        label: "Panel Design & Fabrication",
        href: "/service/panel-design",
        description: "Custom industrial control panels",
      },
      {
        label: "Maintenance & Support",
        href: "/service/maintenance",
        description: "Troubleshooting and ongoing support",
      },
    ],
  },
  // {
  //   label: "Industries",
  //   href: "/industries",
  //   children: [
  //     { label: "Oil & Gas", href: "/industries/oil-gas" },
  //     { label: "Power Generation", href: "/industries/power" },
  //     { label: "Chemical & Petrochemical", href: "/industries/chemical" },
  //     { label: "Pharmaceutical", href: "/industries/pharmaceutical" },
  //     { label: "Food & Beverage", href: "/industries/food-beverage" },
  //     { label: "Water & Wastewater", href: "/industries/water" },
  //   ],
  // },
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
      { label: "Our Office", href: "/contact" },
    ],
  },
];

/* ─── Helpers ────────────────────────────────────────────────────────────── */

const MOBILE_QUERY = "(max-width: 1200px)";
const HOVER_CLOSE_DELAY = 260;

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
    ? "visible pointer-events-auto opacity-100 translate-y-0"
    : "invisible pointer-events-none opacity-0 -translate-y-1";

const Dropdown: React.FC<{
  items: NavChild[];
  open: boolean;
  label: string;
  href: string;
}> = ({ items, open, label, href }) => (
  <div
    className={`absolute left-1/2 top-full z-10 w-[min(590px,calc(100vw-2rem))] -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] duration-200 ease-out motion-reduce:transition-none ${panelState(open)}`}
  >
    <div className="overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-[0_24px_64px_-18px_rgba(11,42,74,0.3)] ring-1 ring-black/[0.02]">
      <div className="flex items-center justify-between gap-4 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-white px-5 py-4">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primaryBlue">
            Explore
          </p>
          <p className="mt-1 text-sm font-semibold text-[#10243E]">{label}</p>
        </div>
        <Link
          href={href}
          className="group inline-flex shrink-0 items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold text-primaryBlue transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue/40"
        >
          View all
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
      <ul className="grid list-none grid-cols-1 gap-1.5 p-3 m-0 sm:grid-cols-2">
        {items.map((child, index) => (
          <li key={child.href}>
            <Link
              href={child.href}
              className="group flex min-h-[66px] items-center gap-3 rounded-xl border border-transparent px-3 py-2.5 transition-[background-color,border-color,transform] duration-150 hover:translate-x-0.5 hover:border-blue-100 hover:bg-blue-50/70 focus-visible:border-blue-100 focus-visible:bg-blue-50/70 focus-visible:outline-none"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-slate-100 font-mono text-[10px] font-semibold text-slate-500 transition-colors group-hover:bg-primaryBlue group-hover:text-white">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-semibold text-slate-800 transition-colors group-hover:text-primaryBlue">
                  {child.label}
                </span>
                {child.description && (
                  <span className="mt-0.5 block truncate text-[11px] text-slate-500">
                    {child.description}
                  </span>
                )}
              </span>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-300 transition-all group-hover:translate-x-0.5 group-hover:text-primaryBlue" />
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
              <span className="relative h-14 w-14 shrink-0 overflow-hidden ">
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
                <Dropdown
                  items={item.children!}
                  open={open}
                  label={item.label}
                  href={item.href}
                />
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
  const drawerRef = useRef<HTMLDivElement>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (isOpen) {
      previouslyFocusedRef.current =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      closeRef.current?.focus();
      return;
    }

    setOpenIndex(null);
    previouslyFocusedRef.current?.focus();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }

      if (e.key !== "Tab" || !drawerRef.current) return;
      const focusable = Array.from(
        drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter(
        (element) =>
          !element.closest("[inert]") && element.getClientRects().length > 0,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    };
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
        aria-hidden={!isOpen}
        inert={!isOpen}
        ref={drawerRef}
        className={`fixed left-0 top-0 z-[120] flex h-dvh w-[min(390px,92vw)] flex-col overflow-hidden border-r border-slate-200 bg-[#F8FAFC] shadow-[24px_0_70px_-24px_rgba(11,42,74,0.42)] transition-transform duration-300 ease-out motion-reduce:transition-none ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="shrink-0 border-b border-slate-200 bg-white px-5 pb-4 pt-4">
          <div className="flex items-center justify-between">
            <Link
              href="/"
              onClick={onClose}
              aria-label="AH Engineering Services — Home"
              className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
            >
              <Image
                src="/assets/images/logo.svg"
                alt="A. H. Engineering Services"
                width={132}
                height={48}
                className="h-11 w-auto"
              />
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close navigation menu"
              className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-500 transition-colors hover:border-slate-300 hover:bg-slate-50 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
            >
              <X size={19} />
            </button>
          </div>
          <div className="mt-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primaryBlue">
                A. H. Engineering Services
              </p>
              <p className="mt-1 text-sm font-semibold text-[#10243E]">
                Explore our website
              </p>
            </div>
            <span className="rounded-full border border-blue-100 bg-blue-50 px-2.5 py-1 text-[10px] font-semibold text-primaryBlue">
              Lahore, Pakistan
            </span>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="flex-1 overflow-y-auto overscroll-contain px-4 py-5"
        >
          <p className="mb-2 px-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-400">
            Main menu
          </p>
          <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
            {NAV_ITEMS.map((item, i) => {
              const active = isActive(pathname, item);
              const hasChildren = !!item.children?.length;
              const expanded = openIndex === i;
              const listId = `mobile-menu-${item.label
                .toLowerCase()
                .replace(/\s+/g, "-")}`;

              return (
                <li
                  key={item.label}
                  className={`overflow-hidden rounded-xl border transition-colors ${
                    active || expanded
                      ? "border-blue-100 bg-white shadow-sm"
                      : "border-transparent bg-transparent"
                  }`}
                >
                  <div className="flex min-h-12 items-center">
                    <Link
                      href={item.href}
                      onClick={onClose}
                      aria-current={active ? "page" : undefined}
                      className={`flex min-h-12 flex-1 items-center px-3.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primaryBlue ${
                        active
                          ? "font-semibold text-primaryBlue"
                          : "font-medium text-slate-700 hover:text-primaryBlue"
                      }`}
                    >
                      {item.label}
                      {active && (
                        <span className="ml-2 h-1.5 w-1.5 rounded-full bg-primaryBlue" />
                      )}
                    </Link>

                    {hasChildren && (
                      <button
                        type="button"
                        aria-expanded={expanded}
                        aria-controls={listId}
                        aria-label={`${expanded ? "Collapse" : "Expand"} ${item.label} links`}
                        onClick={() => setOpenIndex(expanded ? null : i)}
                        className={`mr-1.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue ${
                          expanded
                            ? "bg-blue-50 text-primaryBlue"
                            : "text-slate-400 hover:bg-slate-100 hover:text-primaryBlue"
                        }`}
                      >
                        <ChevronDown
                          size={17}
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
                      <ul
                        id={listId}
                        aria-hidden={!expanded}
                        inert={!expanded}
                        className="m-0 min-h-0 list-none overflow-hidden border-t border-slate-100 px-2 py-1.5 pl-3"
                      >
                        {item.children!.map((child) => (
                          <li key={child.href}>
                            <Link
                              href={child.href}
                              onClick={onClose}
                              aria-current={
                                pathname === child.href ? "page" : undefined
                              }
                              className={`group flex min-h-12 items-start gap-2.5 rounded-lg px-2.5 py-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue ${
                                pathname === child.href
                                  ? "bg-blue-50 text-primaryBlue"
                                  : "text-slate-600 hover:bg-slate-50 hover:text-primaryBlue"
                              }`}
                            >
                              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-slate-100 font-mono text-[9px] font-semibold text-slate-500 transition-colors group-hover:bg-blue-100 group-hover:text-primaryBlue">
                                {String(
                                  item.children!.findIndex(
                                    (entry) => entry.href === child.href,
                                  ) + 1,
                                ).padStart(2, "0")}
                              </span>
                              <span className="min-w-0">
                                <span className="block text-[12.5px] font-semibold">
                                  {child.label}
                                </span>
                                {child.description && (
                                  <span className="mt-0.5 block text-[11px] leading-4 text-slate-400">
                                    {child.description}
                                  </span>
                                )}
                              </span>
                              <ChevronRight className="ml-auto mt-1 h-3.5 w-3.5 shrink-0 text-slate-300 transition-colors group-hover:text-primaryBlue" />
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

        <div className="shrink-0 border-t border-slate-200 bg-white p-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <Link
            href="/contact"
            onClick={onClose}
            className="group flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primaryBlue px-4 py-3 text-sm font-semibold text-white shadow-md shadow-primaryBlue/20 transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue focus-visible:ring-offset-2"
          >
            Discuss a project
            <ArrowRight
              size={15}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>

          <div className="mt-3 grid grid-cols-2 gap-2">
            <a
              href={CONTACT.phoneHref}
              className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-medium text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-primaryBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue"
            >
              <Phone size={13} className="shrink-0 text-primaryBlue" />
              Call our team
            </a>
            <a
              href={`mailto:${CONTACT.email}`}
              className="flex min-h-10 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-2 text-xs font-medium text-slate-600 transition-colors hover:border-blue-200 hover:bg-blue-50 hover:text-primaryBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue"
            >
              <Mail size={13} className="shrink-0 text-primaryBlue" />
              Email us
            </a>
          </div>

          <div className="mt-3 flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[11px] text-slate-400">
              <MapPin size={12} className="shrink-0 text-primaryBlue" />
              {CONTACT.location}
            </p>
            <div className="flex items-center gap-1.5">
            {SOCIALS.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-500 transition-colors hover:border-primaryBlue hover:bg-primaryBlue hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primaryBlue"
              >
                <Icon size={14} />
              </a>
            ))}
            </div>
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