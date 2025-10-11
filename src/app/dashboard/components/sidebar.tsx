"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils"; // fixed to lib/utils
import {
  LayoutDashboard,
  Package,
  FileText,
  ChevronLeft,
  ChevronRight,
  File,
  User,
  Plus,
  Truck,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "Dashboard", href: ["/dashboard"], icon: LayoutDashboard },
  { name: "Products", href: ["/dashboard/products"], icon: Package },
  { name: "Quotations", href: ["/dashboard/quotations", "/dashboard/quotations/all-quotations"], icon: FileText },
  { name: "Purchase Orders", href: ["/dashboard/purchase-orders"], icon: File },
  { name: "Delivery Challans", href: ["/dashboard/delivery-challans"], icon: Truck },
  { name: "Clients", href: ["/dashboard/clients"], icon: User },
  { name: "Add Puchase Order", href: ["/dashboard/purchase-orders/create"], icon: Plus },
  { name: "Create New Quotation", href: ["/dashboard/quotations/create-quotation"], icon: Plus },

];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <div
      className={cn(
        "relative h-screen border-r bg-white shadow-sm transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Collapse/Expand button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-5 z-10 flex h-6 w-6 items-center justify-center rounded-full border bg-white shadow"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {/* Sidebar content */}
      <div className="flex flex-col h-full p-4">
        <img src="/assets/images/logo.svg" alt="Logo" className="w-32" />

        <nav className="flex-1 space-y-2 mt-10">
          {menuItems.map((item) => {
            const isActive = item.href.some((link) => pathname === link);
            return (
              <Link
                key={item.name}
                href={item.href[0]} // Always pass a string to Link
                className={cn(
                  "flex items-center rounded-md px-3 py-2 text-gray-700 transition-colors",
                  collapsed ? "justify-center" : "space-x-2",
                  isActive
                    ? "bg-blue-100 text-blue-700 font-normal"
                    : "hover:bg-blue-100 hover:text-blue-700"
                )}
              >
                <item.icon
                  className={cn(
                    "shrink-0 transition-all",
                    collapsed ? "h-7 w-7" : "h-5 w-5"
                  )}
                />
                {!collapsed && <span>{item.name}</span>}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}
