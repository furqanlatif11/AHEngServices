"use client";

import { Plus, FileText, Package, Users, ShoppingCart, LucideIcon } from "lucide-react";
import Link from "next/link";

/* -----------------------------
   Types
-------------------------------- */

type ActionVariant = "primary" | "success" | "warning" | "info";

interface ActionItem {
  href: string;
  icon: LucideIcon;
  label: string;
  variant: ActionVariant;
}

/* -----------------------------
   Design Tokens
-------------------------------- */

const ACTION_VARIANTS: Record<
  ActionVariant,
  { iconBg: string; iconColor: string }
> = {
  primary: {
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  success: {
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
  warning: {
    iconBg: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  info: {
    iconBg: "bg-indigo-50",
    iconColor: "text-indigo-600",
  },
};

/* -----------------------------
   Component
-------------------------------- */

export function QuickActionsBar() {
  const actions: ActionItem[] = [
    {
      href: "/dashboard/quotations/create-quotation",
      icon: FileText,
      label: "New Quote",
      variant: "primary",
    },
    {
      href: "/dashboard/products",
      icon: Package,
      label: "Add Product",
      variant: "success",
    },
    {
      href: "/dashboard/clients",
      icon: Users,
      label: "New Client",
      variant: "info",
    },
    {
      href: "/dashboard/purchase-orders",
      icon: ShoppingCart,
      label: "Add PO",
      variant: "warning",
    },
  ];

  return (
    <section>
      {/* Header */}
      <div className="flex items-center gap-2 mb-4">
        <Plus size={16} className="text-slate-500" />
        <h3 className="text-sm font-semibold uppercase tracking-wide text-slate-600">
          Quick Actions
        </h3>
      </div>

      {/* Actions */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {actions.map(({ href, icon: Icon, label, variant }) => {
          const styles = ACTION_VARIANTS[variant];

          return (
            <Link key={href} href={href}>
              <div
                className="
                  group flex flex-col items-center justify-center
                  gap-3 p-4 rounded-xl
                  border border-slate-200 bg-white
                  shadow-sm transition
                  hover:shadow-md hover:ring-1 hover:ring-slate-200
                "
              >
                <div
                  className={`w-11 h-11 rounded-lg flex items-center justify-center ${styles.iconBg}`}
                >
                  <Icon size={22} className={styles.iconColor} />
                </div>

                <span className="text-sm font-medium text-slate-700 group-hover:text-slate-900">
                  {label}
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
