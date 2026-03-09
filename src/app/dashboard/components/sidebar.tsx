"use client";

import { useState } from "react";
import clsx from "clsx";
import {
  LayoutDashboard,
  Package,
  FileText,
  ChevronLeft,
  ChevronRight,
  User,
  Plus,
  Truck,
  ShoppingCart,
  LogOut,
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
      { name: "Clients", href: ["/dashboard/clients"], icon: User },
      { name: "Employees", href: ["/dashboard/employees"], icon: User },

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
        "relative h-screen  border-r border-gray-100 transition-all duration-300 ease-in-out shadow-sm",
        collapsed ? "w-20" : "w-72"
      )}
    >
      {/* Collapse/Expand button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute  -right-8 top-28 z-20 flex h-10 w-10 items-center justify-center rounded-lg bg-blue-100 border border-blue-600  hover:shadow-lg hover:scale-110 transition-all duration-200"
        title="Collapse Menu"
      >
        {collapsed ? (
          <ChevronRight size={16} className="text-blue-600" />
        ) : (
          <ChevronLeft size={16} className="text-blue-600" />
        )}
      </button>

      {/* Sidebar content */}
      <div className="flex flex-col h-full">
        {/* Logo Section */}

        {/* Navigation Menu */}
        <nav className="flex-1 py-2 overflow-y-auto">
          {menuItems.map((section, sectionIdx) => (
            <div key={sectionIdx} className="mb-4">
              {!collapsed && (
                <div className="mb-3">
                  <h3 className="px-6 text-sm font-bold text-primaryBlue p-2 rounded mx-2 uppercase tracking-widest">
                    {section.category}
                  </h3>
                  <hr />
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
                        "group relative flex items-center rounded-md px-4 py-3 text-sm font-medium transition-all duration-200",
                        collapsed ? "justify-center" : "gap-3",
                        isQuickAction
                          ? "bg-gradient-to-r flex  justify-center from-blue-600 to-blue-700 text-white shadow-md shadow-blue-200 hover:shadow-lg hover:shadow-blue-300 hover:scale-[1.02]"
                          : isActive
                          ? "bg-white text-blue-700 shadow-lg"
                          : "text-gray-600 hover:bg-white hover:text-blue-600"
                      )}
                    >
                      {isActive && !isQuickAction && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-blue-600 rounded-r-full" />
                      )}

                      <item.icon
                        className={clsx(
                          "flex-shrink-0 transition-all duration-200",
                          collapsed ? "h-5 w-5" : "h-[18px] w-[18px]",
                          isQuickAction
                            ? "text-white"
                            : isActive
                            ? "text-blue-600"
                            : "text-gray-400 group-hover:text-blue-600"
                        )}
                      />

                      {!collapsed && (
                        <span className="truncate">{item.name}</span>
                      )}

                      {collapsed && (
                        <div className="absolute left-full ml-6 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 pointer-events-none group-hover:opacity-100 transition-opacity whitespace-nowrap z-50 shadow-xl">
                          {item.name}
                          <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-gray-900" />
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
            "h-20 flex items-center border-b border-gray-100",
            collapsed ? "px-4 justify-center" : "px-6"
          )}
        >
          {collapsed ? (
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-md">
              <span className="text-white font-bold text-base">AH</span>
            </div>
          ) : (
            <div className="relative items-center gap-3">
              <div className=" flex items-center justify-center flex-shrink-0 gap-4">
                <Image
                  src="/assets/images/aheWhatsappCover.png"
                  alt="A.H. Engineering"
                  width={50}
                  height={50}
                  className="rounded-full"
                />
                <div className="">
                  <p className=" text-gray-800 text-base block leading-tight">
                    A. H. Engineering Servces
                  </p>
                  <p className="text-gray-500 text-xs font-medium">
                    Management System
                  </p>
                </div>
              </div>

              <div className="py-2">
                <button
                  onClick={() => {
                    setIsLoggingOut(true);
                    signOut({ callbackUrl: "/auth/signin" });
                  }}
                  disabled={isLoggingOut}
                  className={` absolute -right-8 top-0 rounded-md flex gap-3  px-3 py-2.5 text-sm bg-red-600  text-white hover:bg-red-700 transition-colors ${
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
