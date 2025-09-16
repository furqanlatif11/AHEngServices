"use client";

import { useState } from "react";
import { cn } from "@/app/lib/utils";
import {
  LayoutDashboard,
  Package,
  FileText,
  ChevronLeft,
  ChevronRight,
  File,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  { name: "Dashboard", href: ["/dashboard"], icon: LayoutDashboard },
  { name: "Products", href: ["/dashboard/products"], icon: Package },
  {
    name: "Purchase Orders",
    href: ["/dashboard/purchase-orders", "/dashboard/purchase-orders/create"],
    icon: File,
  },
  {
    name: "Quotations",
    href: [
      "/dashboard/quotations",
      "/dashboard/quotations/create-quotation",
      "/dashboard/quotations/all-quotations",
    ],
    icon: FileText,
  },
  { name: "Clients", href: ["/dashboard/clients"], icon: User },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const pathname = usePathname();

  return (
    <aside
      className={cn(
        "relative h-screen border-r bg-gradient-to-b from-white to-slate-50 shadow-sm transition-all duration-300 flex flex-col",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Collapse/Expand button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-5 z-10 flex h-7 w-7 items-center justify-center rounded-full border bg-white shadow hover:bg-slate-50 transition"
      >
        {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>

      {/* Logo */}
      <div className="flex items-center justify-center py-6 border-b">
        {collapsed ? (
          <img src="/assets/images/logo-icon.svg" alt="Logo" className="h-8" />
        ) : (
          <img src="/assets/images/logo.svg" alt="Logo" className="h-10" />
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-2 py-4 space-y-1 overflow-y-auto">
        {menuItems.map((item) => {
          const isActive = item.href.some((link) => pathname === link);
          return (
            <Link
              key={item.name}
              href={item.href[0]}
              className={cn(
                "group flex items-center rounded-lg px-3 py-2 text-sm font-medium transition-all",
                collapsed ? "justify-center" : "space-x-3",
                isActive
                  ? "bg-blue-100 text-blue-700 shadow-sm"
                  : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
              )}
            >
              <item.icon
                className={cn(
                  "shrink-0 transition-colors",
                  collapsed ? "h-6 w-6" : "h-5 w-5"
                )}
              />
              {!collapsed && <span>{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      {/* Footer (optional) */}
      <div className="border-t px-3 py-4 text-xs text-slate-500">
        {!collapsed && <p>© {new Date().getFullYear()} Your Company</p>}
      </div>
    </aside>
  );
}
