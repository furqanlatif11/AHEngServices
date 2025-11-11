"use client";

import { Plus, FileText, Package, Users, ShoppingCart } from "lucide-react";
import Link from "next/link";

export function QuickActionsBar() {
  const actions = [
    {
      href: "/dashboard/quotations/create-quotation",
      icon: FileText,
      label: "New Quote",
      accent: "bg-blue-500/10 text-blue-100 hover:bg-blue-500/20",
    },
    {
      href: "/dashboard/products",
      icon: Package,
      label: "Add Product",
      accent: "bg-emerald-500/10 text-emerald-100 hover:bg-emerald-500/20",
    },
    {
      href: "/dashboard/clients",
      icon: Users,
      label: "New Client",
      accent: "bg-purple-500/10 text-purple-100 hover:bg-purple-500/20",
    },
    {
      href: "/dashboard/purchase-orders",
      icon: ShoppingCart,
      label: "Add PO",
      accent: "bg-orange-500/10 text-orange-100 hover:bg-orange-500/20",
    },
  ];

  return (
    <section className="bg-primaryBlue text-white rounded-2xl shadow-lg p-6 relative overflow-hidden">
      {/* Background Accent Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-700/30 via-primaryBlue to-indigo-800/40 pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between mb-6">
        <h3 className="text-sm font-semibold uppercase tracking-wider flex items-center gap-2 text-blue-100">
          <Plus size={18} className="text-white/80" />
          Quick Actions
        </h3>
      </div>

      {/* Action Buttons */}
      <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4">
        {actions.map(({ href, icon: Icon, label, accent }) => (
          <Link key={href} href={href}>
            <div
              className={`
                group flex flex-col items-center justify-center
                gap-3 p-5 rounded-xl border border-white/10 
                bg-white/10 hover:bg-white/15 backdrop-blur-sm
                shadow-md hover:shadow-xl transition-all duration-300
                hover:-translate-y-1
              `}
            >
              <div
                className={`flex items-center justify-center w-12 h-12 rounded-full ${accent} transition-all duration-300`}
              >
                <Icon size={22} />
              </div>
              <span className="text-sm font-medium text-white group-hover:text-gray-100">
                {label}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
