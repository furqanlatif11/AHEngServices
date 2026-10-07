"use client";

import { useQuery } from "@tanstack/react-query";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import { PieChart as PieIcon } from "lucide-react";
import { ChartCard } from "./chart-card";
import { COLORS } from "./chart-theme";
import { useChartAnimation } from "./use-chart-animation";

interface StatusRow {
  status: string;
  count: number;
}

const colorFor = (status: string) => {
  const s = status.toLowerCase();
  if (s === "approved") return COLORS.success;
  if (s === "pending") return COLORS.warning;
  return COLORS.slate;
};

const labelFor = (status: string) =>
  status ? status.charAt(0).toUpperCase() + status.slice(1).toLowerCase() : "Unknown";

export function StatusDonut() {
  const { data: rows, isError: error } = useQuery({
    queryKey: ["analytics", "quotation-status"],
    queryFn: async ({ signal }): Promise<StatusRow[]> => {
      const res = await fetch("/api/analytics/quotation-status", { signal });
      if (!res.ok) throw new Error("Failed to load status breakdown");
      return res.json();
    },
  });

  const total = rows?.reduce((s, r) => s + r.count, 0) ?? 0;
  const approved =
    rows
      ?.filter((r) => r.status.toLowerCase() === "approved")
      .reduce((s, r) => s + r.count, 0) ?? 0;
  const rate = total > 0 ? (approved / total) * 100 : 0;
  const anim = useChartAnimation(!!rows && total > 0);
  const summary = `Quotation status breakdown: ${
    rows?.map((r) => `${r.count} ${labelFor(r.status).toLowerCase()}`).join(", ") ?? ""
  }. Approval rate ${Math.round(rate)}%.`;

  return (
    <ChartCard title="Quotation status" subtitle="All time">
      {error ? (
        <div className="flex h-[240px] items-center justify-center text-[13px] text-muted">
          Couldn&apos;t load status breakdown.
        </div>
      ) : rows === undefined ? (
        <div className="animate-pulse" aria-busy="true">
          <div className="mx-auto h-[180px] w-[180px] rounded-full bg-line/60" />
          <div className="mt-5 space-y-2">
            <div className="h-4 w-full rounded bg-line" />
            <div className="h-4 w-full rounded bg-line" />
          </div>
        </div>
      ) : total === 0 ? (
        <div className="flex h-[240px] flex-col items-center justify-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-canvas">
            <PieIcon size={22} className="text-muted" />
          </div>
          <p className="text-[15px] font-semibold text-text">No quotations yet</p>
          <p className="text-[13px] text-muted">
            Status breakdown will appear once quotes exist.
          </p>
        </div>
      ) : (
        <div>
          <p className="sr-only">{summary}</p>
          <div
            className="relative mx-auto h-[180px] w-full max-w-[220px]"
            role="img"
            aria-label={`Donut chart. ${summary}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={rows}
                  dataKey="count"
                  nameKey="status"
                  innerRadius="62%"
                  outerRadius="85%"
                  paddingAngle={3}
                  cornerRadius={6}
                  stroke="none"
                  {...anim}
                >
                  {rows.map((r) => (
                    <Cell key={r.status} fill={colorFor(r.status)} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="num text-3xl font-semibold text-text">
                {Math.round(rate)}%
              </span>
              <span className="text-[11px] uppercase tracking-wider text-muted">
                approval rate
              </span>
            </div>
          </div>

          <ul className="mt-5 space-y-2">
            {rows.map((r) => (
              <li
                key={r.status}
                className="flex items-center justify-between text-[13px]"
              >
                <span className="flex items-center gap-2 text-text">
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: colorFor(r.status) }}
                  />
                  {labelFor(r.status)}
                </span>
                <span className="num font-medium text-text">
                  {r.count.toLocaleString("en-US")}
                </span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ChartCard>
  );
}
