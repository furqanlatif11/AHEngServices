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
  topAccent: string;
  trend?: Trend;
  subtitle?: React.ReactNode;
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
    accent: "text-brand",
    iconBg: "bg-brand-soft",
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
  topAccent,
  trend,
  subtitle,
  loading = false,
  density = "comfortable",
  footer,
  quickAction,
}: StatsCardProps) {
  const styles = STATS_VARIANTS[variant];
  const padding = density === "compact" ? "p-4" : "p-5";

  const formattedValue =
    typeof value === "number" ? new Intl.NumberFormat().format(value) : value;

  return (
    <div
      role="region"
      aria-label={`${title} statistics`}
      className={`card group relative border-t-[3px] ${topAccent} ${padding} shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[0_8px_18px_rgba(15,23,42,0.08)] ${
        loading ? "pointer-events-none opacity-60" : ""
      }`}
    >
      {/* Quick Action */}

      {/* Header */}
      <div className="mb-4 flex items-start justify-between">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
          {title}
        </p>
        <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${styles.iconBg}`}>
          <Icon size={18} className={styles.accent} />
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

      <div className="flex items-center justify-between">
        {/* Value */}
        <p className="num text-4xl font-semibold text-text">
          {loading ? (
            <span className="inline-block h-10 w-24 animate-pulse rounded-lg bg-line align-middle" />
          ) : (
            formattedValue
          )}
        </p>
        {quickAction && (
          <Link
            href={quickAction.href}
            aria-label={quickAction.label || `Add ${title}`}
            className="flex h-7 w-7 items-center justify-center rounded-lg text-muted opacity-0 transition-colors hover:bg-brand-soft hover:text-brand focus-visible:opacity-100 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
          >
            <Plus size={16} />
          </Link>
        )}
      </div>
      {loading ? (
        <div className="mt-3 h-5 w-28 animate-pulse rounded bg-line" />
      ) : (
        subtitle && <div className="mt-3 text-[13px] text-muted">{subtitle}</div>
      )}

      {footer && <div className="mt-4">{footer}</div>}
    </div>
  );
}
