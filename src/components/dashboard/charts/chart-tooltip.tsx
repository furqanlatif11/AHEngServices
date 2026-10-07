"use client";

import type { ReactNode } from "react";

interface TooltipEntry {
  name?: string | number;
  value?: string | number;
  color?: string;
  dataKey?: string | number;
}

interface ChartTooltipProps {
  active?: boolean;
  payload?: TooltipEntry[];
  label?: string | number;
  labelFormatter?: (label: string | number) => ReactNode;
  valueFormatter?: (value: number, name?: string | number) => ReactNode;
}

export function ChartTooltip({
  active,
  payload,
  label,
  labelFormatter,
  valueFormatter,
}: ChartTooltipProps) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="min-w-[120px] rounded-lg bg-[#0B1220] px-3 py-2 text-xs text-white shadow-[0_8px_24px_rgba(11,18,32,0.35)]">
      {label !== undefined && label !== "" && (
        <p className="mb-1.5 font-medium text-slate-400">
          {labelFormatter ? labelFormatter(label) : label}
        </p>
      )}
      <ul className="space-y-1">
        {payload.map((entry, i) => (
          <li
            key={`${entry.dataKey ?? entry.name ?? i}`}
            className="flex items-center justify-between gap-4"
          >
            <span className="flex items-center gap-1.5 text-slate-300">
              {entry.color && (
                <span
                  className="h-2 w-2 flex-shrink-0 rounded-full"
                  style={{ backgroundColor: entry.color }}
                />
              )}
              {entry.name}
            </span>
            <span className="num font-medium text-white">
              {typeof entry.value === "number" && valueFormatter
                ? valueFormatter(entry.value, entry.name)
                : entry.value}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
