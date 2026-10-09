"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { FaFacebookF, FaLinkedinIn } from "react-icons/fa";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const [openMenu, setOpenMenu] = useState<string | null>(null);

  const menus = [
    {
      title: "Company",
      items: ["About", "Services", "Products", "Contact"],
      baseHref: "/",
    },
    {
      title: "Top Products",
      items: [
        "Transmitters",
        "Valves",
        "Gauges",
        "Positioners",
        "Indicators & Controllers",
      ],
      baseHref: "/products/",
    },
    {
      title: "Services",
      items: ["Installation", "Commissioning", "PLC Programming", "Products"],
      baseHref: "/service/",
    },
  ];

  const contacts = [
    {
      icon: Phone,
      text: "+92 321-8438377",
      href: "tel:+923218438377",
    },
    {
      icon: Phone,
      text: "+92 321-8468477",
      href: "tel:+923218468477",
    },
    {
      icon: Mail,
      text: "sales@ahengineeringservices.com",
      href: "mailto:sales@ahengineeringservices.com",
    },
    {
      icon: Mail,
      text: "faizan@ahengineeringservices.com",
      href: "mailto:faizan@ahengineeringservices.com",
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden border-t border-[#24466B] bg-[linear-gradient(120deg,#0B1B2D_0%,#102943_52%,#123B68_100%)] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-40 [background-image:repeating-linear-gradient(135deg,rgba(255,255,255,0.035)_0px,rgba(255,255,255,0.035)_1px,transparent_1px,transparent_9px)] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-36 -z-10 h-[30rem] w-[30rem] rounded-full bg-blue-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-44 -left-36 -z-10 h-[28rem] w-[28rem] rounded-full bg-sky-400/[0.06] blur-3xl"
      />

      <div className="mx-auto max-w-7xl px-5 pb-8 pt-12 sm:px-8 sm:pt-16">
        <div className="grid gap-8 border-b border-white/10 pb-10 lg:grid-cols-2 lg:items-stretch lg:gap-12 lg:pb-12">
          <div className="flex flex-col items-start justify-center">
            <div className="mb-5 flex h-14 items-center">
              <Image
                src="/assets/images/logo.svg"
                alt="A. H. Engineering Services"
                width={150}
                height={46}
                className="h-auto w-[150px]"
              />
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-300">
              Engineering that keeps industry moving
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              A. H. Engineering Services
            </h2>
            <p className="mt-3 max-w-lg text-sm leading-7 text-slate-300">
              Industrial automation, control systems, and instrumentation
              solutions—supporting operations from Lahore, Pakistan.
            </p>
            <p className="mt-4 flex items-start gap-2.5 text-sm leading-6 text-slate-300">
              <MapPin
                className="mt-1 h-4 w-4 shrink-0 text-blue-300"
                aria-hidden="true"
              />
              Suit#2, 2nd Floor, Liaqat Plaza, Liaqat Chowk, Sabzazar, Lahore
            </p>
          </div>

          <div className="relative isolate flex flex-col items-start justify-center overflow-hidden rounded-2xl border border-white/10 bg-[linear-gradient(125deg,#174477_0%,#1D5591_58%,#2467A5_100%)] p-6 text-white shadow-[0_22px_50px_-30px_rgba(0,10,30,0.8)] sm:p-8">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-16 -top-28 -z-10 h-72 w-72 rounded-full border-[32px] border-white/[0.08]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 right-24 -z-10 h-56 w-56 rounded-full border border-white/10"
            />
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-blue-100">
              Have a project in mind?
            </p>
            <h3 className="mt-2 max-w-lg text-2xl font-bold leading-tight sm:text-3xl">
              Let’s find the right engineering solution.
            </h3>
            <p className="mt-3 max-w-md text-sm leading-6 text-blue-100">
              Tell us what your operation needs and start a conversation with
              our team.
            </p>
            <Link
              href="/contact"
              className="group mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-semibold text-primaryBlue shadow-sm transition-colors hover:bg-blue-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-primaryBlue"
            >
              Request a quote
              <ArrowRight
                className="h-4 w-4 transition-transform group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-x-8 gap-y-9 border-b border-white/10 py-10 sm:grid-cols-2 md:grid-cols-4 md:py-12">
          {menus.map((menu) => {
            const isOpen = openMenu === menu.title;
            const listId = `footer-menu-${menu.title
              .toLowerCase()
              .replace(/\s+/g, "-")}`;

            return (
              <div key={menu.title} className="flex flex-col">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={listId}
                  className="flex w-full items-center justify-between text-left text-sm font-bold text-white md:mb-4 md:cursor-default"
                  onClick={() =>
                    setOpenMenu(isOpen ? null : menu.title)
                  }
                >
                  {menu.title}
                  <ChevronDown
                    className={`h-4 w-4 text-blue-300 transition-transform duration-200 md:hidden ${
                      isOpen ? "rotate-180" : ""
                    }`}
                    aria-hidden="true"
                  />
                </button>
                <ul
                  id={listId}
                  className={`mt-4 flex flex-col gap-3 overflow-hidden text-sm transition-[max-height] duration-300 md:mt-0 md:max-h-none ${
                    isOpen ? "max-h-60" : "max-h-0 md:max-h-none"
                  }`}
                >
                  {menu.items.map((item) => (
                    <li key={item}>
                      <Link
                        href={`${menu.baseHref}${item
                          .toLowerCase()
                          .replace(/\s+/g, "-")}`}
                        className="group inline-flex items-center gap-1.5 text-slate-300 transition-colors hover:text-white"
                      >
                        {item}
                        <ArrowUpRight
                          className="h-3.5 w-3.5 text-blue-200 opacity-0 transition-opacity group-hover:opacity-100"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <div className="flex flex-col gap-3">
            <h4 className="mb-1 text-sm font-bold text-white">
              Get in touch
            </h4>
            {contacts.map(({ icon: Icon, text, href }) => (
              <Link
                key={href}
                href={href}
                className="group flex min-w-0 items-start gap-2.5 text-sm text-slate-300 transition-colors hover:text-white"
              >
                <Icon
                  className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                  aria-hidden="true"
                />
                <span className="break-all">{text}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {currentYear}{" "}
            <span className="font-semibold text-white">
              A. H. Engineering Services
            </span>
            . All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <Link
              href="https://www.facebook.com/profile.php?id=61579167981223"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Facebook"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-blue-100 transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primaryBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102943]"
            >
              <FaFacebookF aria-hidden="true" />
            </Link>
            <Link
              href="https://www.linkedin.com/company/ah-engineering-services/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] text-blue-100 transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-primaryBlue focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#102943]"
            >
              <FaLinkedinIn aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
