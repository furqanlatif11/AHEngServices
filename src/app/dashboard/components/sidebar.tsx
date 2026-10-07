"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  LayoutDashboard,
  Package,
  FileText,
  ChevronLeft,
  ChevronRight,
  CircleUser ,
  Plus,
  Truck,
  ShoppingCart,
  LogOut,
  Users 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";
import { signOut } from "next-auth/react";

// using clsx from the 'clsx' package

const menuItems = [
  {
    category: "Main",
    items: [
      { name: "Dashboard", href: ["/dashboard"], icon: LayoutDashboard },
      { name: "Products", href: ["/dashboard/products"], icon: Package },
      { name: "Clients", href: ["/dashboard/clients"], icon: Users },
      { name: "Employees", href: ["/dashboard/employees"], icon: CircleUser },

    ],
  },
  {
    category: "Documents",
    items: [
      {
        name: "Quotations",
        href: ["/dashboard/quotations", "/dashboard/quotations/all-quotations"],
        icon: FileText,
      },
      {
        name: "Purchase Orders",
        href: ["/dashboard/purchase-orders"],
        icon: ShoppingCart,
      },
      {
        name: "Delivery Challans",
        href: ["/dashboard/delivery-challans"],
        icon: Truck,
      },
    ],
  },
  {
    category: "Quick Actions",
    items: [
      {
        name: "Add Purchase Order",
        href: ["/dashboard/purchase-orders/create"],
        icon: Plus,
      },
      {
        name: "Create Quotation",
        href: ["/dashboard/quotations/create-quotation"],
        icon: Plus,
      },
    ],
  },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  return (
    <div
      className={clsx(
        "relative h-screen border-r border-ink-line bg-ink text-slate-300 shadow-sm transition-[width] duration-200 ease-in-out",
        collapsed ? "w-20" : "w-72"
      )}
    >
      {/* Collapse/Expand button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3.5 top-28 z-20 flex h-7 w-7 items-center justify-center rounded-full border border-ink-line bg-ink shadow-sm transition-colors hover:bg-ink-2"
        title="Collapse Menu"
      >
        {collapsed ? (
          <ChevronRight size={16} className="text-slate-400" />
        ) : (
          <ChevronLeft size={16} className="text-slate-400" />
        )}
      </button>

      {/* Sidebar content */}
      <div className="flex flex-col h-full">
        {/* Logo Section */}

        {/* Navigation Menu */}
        <nav className="flex-1  py-2">
          {menuItems.map((section, sectionIdx) => (
            <div key={sectionIdx} className="mb-4">
              {!collapsed && (
                <div className="mb-2">
                  <h3 className="mx-2 rounded px-3 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-500">
                    {section.category}
                  </h3>
                </div>
              )}
              <div className="space-y-1 px-3">
                {section.items.map((item) => {
                  const isActive = item.href.some((link) => pathname === link);
                  const isQuickAction = section.category === "Quick Actions";
                  return (
                    <Link
                      key={item.name}
                      href={item.href[0]}
                      className={clsx(
                        "group relative flex h-10 items-center rounded-lg px-3 text-sm font-medium transition-colors duration-200",
                        collapsed ? "justify-center" : "gap-3",
                        isQuickAction
                          ? item.name === "Create Quotation"
                            ? "justify-center bg-brand text-white shadow-sm shadow-black/10 hover:bg-brand/90"
                            : "justify-center border border-ink-line bg-transparent text-slate-200 hover:bg-white/5"
                          : isActive
                          ? "bg-white/10 text-white"
                          : "text-slate-300 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      {isActive && !isQuickAction && (
                        <div className="absolute left-0 top-1/2 h-6 w-[3px] -translate-y-1/2 rounded-r-full bg-brand" />
                      )}

                      <item.icon
                        className={clsx(
                          "flex-shrink-0 transition-all duration-200",
                          collapsed ? "h-5 w-5" : "h-[18px] w-[18px]",
                          isQuickAction
                            ? item.name === "Create Quotation"
                              ? "text-white"
                              : "text-slate-400"
                            : isActive
                            ? "text-[#7C9BFF]"
                            : "text-slate-400 group-hover:text-white"
                        )}
                      />

                      {!collapsed && (
                        <span className="truncate">{item.name}</span>
                      )}

                      {collapsed && (
                        <div className="pointer-events-none absolute left-full z-50 ml-6 whitespace-nowrap rounded-lg bg-ink-2 px-3 py-2 text-xs text-white opacity-0 shadow-xl transition-opacity group-hover:opacity-100">
                          {item.name}
                          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-ink-2" />
                        </div>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
        <div
          className={clsx(
            "flex items-center p-3",
            collapsed ? "justify-center" : ""
          )}
        >
          {collapsed ? (
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand shadow-sm">
              <span className="text-white font-bold text-base">AH</span>
            </div>
          ) : (
            <div className="relative flex w-full items-center justify-between gap-2 rounded-xl bg-ink-2 p-3">
              <div className="flex min-w-0 items-center gap-3">
                <Image
                  src="/assets/images/aheWhatsappCover.png"
                  alt="A.H. Engineering"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div className="min-w-0">
                  <p className="block leading-tight text-white">
                    A. H. Engineering Servces
                  </p>
                  <p className="text-xs font-medium text-slate-500">
                    Management System
                  </p>
                </div>
              </div>

              <div>
                <button
                  onClick={() => {
                    setIsLoggingOut(true);
                    signOut({ callbackUrl: "/auth/signin" });
                  }}
                  disabled={isLoggingOut}
                  className={`inline-flex items-center gap-2 rounded-lg p-2 text-slate-400 transition-colors hover:bg-red-500/10 hover:text-red-400 ${
                    isLoggingOut ? "opacity-70 cursor-not-allowed" : ""
                  }`}
                >
                  {isLoggingOut ? (
                    <>
                      <svg
                        className="animate-spin h-4 w-4 text-red-600"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        ></circle>
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        ></path>
                      </svg>
                      <span>Logging out...</span>
                    </>
                  ) : (
                    <>
                      <LogOut className="h-4 w-4" />
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
