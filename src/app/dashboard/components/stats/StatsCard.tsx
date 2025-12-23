import { LucideIcon, TrendingUp, TrendingDown, Plus } from "lucide-react";
import Link from "next/link";
import React from "react";

/* -----------------------------
   Types
-------------------------------- */

type Variant = "primary" | "success" | "warning" | "info";
type Density = "compact" | "comfortable";

interface Trend {
  value: number;
  direction: "up" | "down";
}

interface QuickAction {
  href: string;
  label?: string;
}

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: LucideIcon;
  variant?: Variant;
  trend?: Trend;
  subtitle?: string;
  loading?: boolean;
  density?: Density;
  footer?: React.ReactNode;
  quickAction?: QuickAction;
}

/* -----------------------------
   Design Tokens
-------------------------------- */

const STATS_VARIANTS: Record<
  Variant,
  {
    border: string;
    accent: string;
    iconBg: string;
  }
> = {
  primary: {
    border: "border-slate-200",
    accent: "text-blue-600",
    iconBg: "bg-blue-50",
  },
  success: {
    border: "border-slate-200",
    accent: "text-emerald-600",
    iconBg: "bg-emerald-50",
  },
  warning: {
    border: "border-slate-200",
    accent: "text-amber-600",
    iconBg: "bg-amber-50",
  },
  info: {
    border: "border-slate-200",
    accent: "text-indigo-600",
    iconBg: "bg-indigo-50",
  },
};

/* -----------------------------
   Component
-------------------------------- */

export function StatsCard({
  title,
  value,
  icon: Icon,
  variant = "primary",
  trend,
  subtitle,
  loading = false,
  density = "comfortable",
  footer,
  quickAction,
}: StatsCardProps) {
  const styles = STATS_VARIANTS[variant];
  const padding = density === "compact" ? "p-4" : "p-6";

  const formattedValue =
    typeof value === "number" ? new Intl.NumberFormat().format(value) : value;

  return (
    <div
      role="region"
      aria-label={`${title} statistics`}
      className={`
        relative rounded-xl border ${styles.border}
        bg-white ${padding}
        shadow-sm transition
        hover:shadow-md hover:ring-1 hover:ring-slate-200
        ${loading ? "opacity-60 pointer-events-none" : ""}
      `}
    >
      {/* Quick Action */}

      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div
            className={`w-11 h-11 rounded-lg flex items-center justify-center ${styles.iconBg}`}
          >
            <Icon size={22} className={styles.accent} />
          </div>

          <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
            {title}
          </p>
        </div>

        {trend && (
          <div
            className={`flex items-center gap-1 text-xs font-semibold ${
              trend.direction === "up" ? "text-emerald-600" : "text-red-600"
            }`}
          >
            {trend.direction === "up" ? (
              <TrendingUp size={14} />
            ) : (
              <TrendingDown size={14} />
            )}
            {trend.value}%
          </div>
        )}
      </div>

      <div className="flex gap-4">
        {/* Value */}
        <p className="text-3xl font-semibold text-slate-900">
          {loading ? (
            <span className="inline-block w-24 h-8 bg-slate-200 rounded animate-pulse" />
          ) : (
            formattedValue
          )}
        </p>
        {quickAction && (
          <Link
            href={quickAction.href}
            aria-label={quickAction.label || `Add ${title}`}
            className="
            
            w-8 h-8 rounded-md
            flex items-center justify-center
            border border-slate-200
            bg-blue-100 text-blue-600
            hover:text-slate-900 hover:bg-slate-50
            transition
          "
          >
            <Plus size={16} />
          </Link>
        )}
      </div>
      {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}

      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}
