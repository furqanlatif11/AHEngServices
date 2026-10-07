"use client";

import { useId, useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { LineChart } from "lucide-react";
import { ChartCard } from "./chart-card";
import { ChartTooltip } from "./chart-tooltip";
import { COLORS, formatPKR } from "./chart-theme";
import { useChartAnimation } from "./use-chart-animation";

interface TrendPoint {
  date: string;
  total: number;
  count: number;
}

type Range = 7 | 30 | 90;
const RANGES: Range[] = [7, 30, 90];

// Dates arrive as YYYY-MM-DD; format in UTC so the label never shifts a day
const formatDate = (date: string, withYear = false) =>
  new Date(`${date}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: withYear ? "numeric" : undefined,
    timeZone: "UTC",
  });

async function fetchTrend(
  days: number,
  offset: number,
  signal: AbortSignal,
): Promise<TrendPoint[]> {
  const res = await fetch(
    `/api/analytics/quotation-trend?days=${days}&offset=${offset}`,
    { signal },
  );
  if (!res.ok) throw new Error("Failed to load quotation trend");
  return res.json();
}

function SegmentedControl({
  value,
  onChange,
}: {
  value: Range;
  onChange: (r: Range) => void;
}) {
  return (
    <div className="inline-flex rounded-lg bg-canvas p-0.5">
      {RANGES.map((r) => (
        <button
          key={r}
          type="button"
          aria-pressed={value === r}
          onClick={() => onChange(r)}
          className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
            value === r
              ? "bg-white text-text shadow-sm"
              : "text-muted hover:text-text"
          }`}
        >
          {r}D
        </button>
      ))}
    </div>
  );
}

function TrendSkeleton() {
  return (
    <div className="animate-pulse" aria-busy="true">
      <div className="mb-4 flex items-center gap-3">
        <div className="h-9 w-44 rounded-lg bg-line" />
        <div className="h-6 w-24 rounded-full bg-line" />
      </div>
      <div className="h-[200px] rounded-lg bg-line/60" />
    </div>
  );
}

export function QuotationTrend() {
  const [range, setRange] = useState<Range>(30);
  const gradientId = `trend-fill-${useId().replace(/:/g, "")}`;

  const currentQuery = useQuery({
    queryKey: ["analytics", "quotation-trend", range, 0],
    queryFn: ({ signal }) => fetchTrend(range, 0, signal),
  });
  const previousQuery = useQuery({
    queryKey: ["analytics", "quotation-trend", range, range],
    queryFn: ({ signal }) => fetchTrend(range, range, signal),
  });

  const error = currentQuery.isError || previousQuery.isError;
  // Wait for both windows so the delta never flashes in late
  const bothReady = currentQuery.isSuccess && previousQuery.isSuccess;
  const current = bothReady ? currentQuery.data : undefined;
  const previous = bothReady ? previousQuery.data : undefined;

  const stats = useMemo(() => {
    if (!current) return null;
    const total = current.reduce((s, p) => s + p.total, 0);
    const count = current.reduce((s, p) => s + p.count, 0);
    const prevTotal = previous?.reduce((s, p) => s + p.total, 0) ?? 0;
    const delta = prevTotal > 0 ? ((total - prevTotal) / prevTotal) * 100 : null;
    return { total, count, delta };
  }, [current, previous]);

  const loading = !error && current === undefined;
  const anim = useChartAnimation(!!stats && stats.count > 0);

  const summary = stats
    ? `Quotation value over the last ${range} days: PKR ${Math.round(stats.total).toLocaleString("en-US")} across ${stats.count} quotations${
        stats.delta !== null
          ? `, ${stats.delta >= 0 ? "up" : "down"} ${Math.abs(stats.delta).toFixed(1)}% versus the previous period`
          : ""
      }.`
    : "";

  return (
    <ChartCard
      title="Quotation value"
      subtitle={`Last ${range} days`}
      action={<SegmentedControl value={range} onChange={setRange} />}
    >
      {error ? (
        <div className="flex h-[240px] items-center justify-center text-[13px] text-muted">
          Couldn&apos;t load quotation trend.
        </div>
      ) : loading || !stats || !current ? (
        <TrendSkeleton />
      ) : stats.count === 0 ? (
        <div className="flex h-[240px] flex-col items-center justify-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-canvas">
            <LineChart size={22} className="text-muted" />
          </div>
          <p className="text-[15px] font-semibold text-text">
            No quotations in this period
          </p>
          <p className="text-[13px] text-muted">
            Quotation value will appear here once quotes are created.
          </p>
        </div>
      ) : (
        <div>
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <p className="num text-3xl font-semibold text-text">
              <span className="mr-1.5 text-xs font-normal text-muted">PKR</span>
              {Math.round(stats.total).toLocaleString("en-US")}
            </p>
            {stats.delta !== null ? (
              <span
                className={`num inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium ${
                  stats.delta >= 0
                    ? "bg-success-soft text-success"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {stats.delta >= 0 ? "+" : ""}
                {stats.delta.toFixed(1)}%
                <span className="ml-1 font-normal opacity-80">
                  vs previous period
                </span>
              </span>
            ) : (
              <span className="text-xs text-muted">No previous period data</span>
            )}
          </div>

          <p className="sr-only">{summary}</p>
          <div
            className="h-[200px] w-full"
            role="img"
            aria-label={`Area chart. ${summary}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={current}
                margin={{ top: 4, right: 8, bottom: 0, left: 0 }}
              >
                <defs>
                  <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor={COLORS.brand} stopOpacity={0.2} />
                    <stop offset="100%" stopColor={COLORS.brand} stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid vertical={false} stroke={COLORS.grid} />
                <XAxis
                  dataKey="date"
                  tickFormatter={(d: string) => formatDate(d)}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: COLORS.slate }}
                  minTickGap={24}
                  tickMargin={8}
                />
                <YAxis
                  tickFormatter={(v: number) => formatPKR(v)}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: COLORS.slate }}
                  width={44}
                />
                <Tooltip
                  cursor={{ stroke: COLORS.grid }}
                  content={({ active, payload }) => {
                    const point = payload?.[0]?.payload as TrendPoint | undefined;
                    if (!active || !point) return null;
                    return (
                      <ChartTooltip
                        active
                        label={formatDate(point.date, true)}
                        payload={[
                          { name: "Total", value: point.total, color: COLORS.brand },
                          { name: "Quotes", value: point.count },
                        ]}
                        valueFormatter={(v, name) =>
                          name === "Total"
                            ? `PKR ${Math.round(v).toLocaleString("en-US")}`
                            : v
                        }
                      />
                    );
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="total"
                  stroke={COLORS.brand}
                  strokeWidth={2}
                  fill={`url(#${gradientId})`}
                  {...anim}
                  activeDot={{ r: 4, fill: COLORS.brand, stroke: "#fff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      )}
    </ChartCard>
  );
}
