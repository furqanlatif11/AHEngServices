"use client";

import type { ReactNode } from "react";

interface ChartCardProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  bodyClassName?: string;
}

export function ChartCard({
  title,
  subtitle,
  action,
  children,
  className = "",
  bodyClassName = "",
}: ChartCardProps) {
  return (
    <section className={`card flex flex-col ${className}`}>
      <div className="flex items-start justify-between gap-3 px-5 pt-5">
        <div className="min-w-0">
          <h3 className="truncate text-base font-semibold text-text">
            {title}
          </h3>
          {subtitle && <p className="text-[13px] text-muted">{subtitle}</p>}
        </div>
        {action && <div className="flex-shrink-0">{action}</div>}
      </div>

      <div className={`min-h-[280px] flex-1 p-5 ${bodyClassName}`}>
        {children}
      </div>
    </section>
  );
}
