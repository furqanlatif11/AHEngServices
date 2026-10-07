"use client";

import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  Cell,
  LabelList,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Users } from "lucide-react";
import { ChartCard } from "./chart-card";
import { ChartTooltip } from "./chart-tooltip";
import { COLORS, formatPKR } from "./chart-theme";
import { useChartAnimation } from "./use-chart-animation";

interface TopClientRow {
  clientName: string;
  total: number;
  quoteCount: number;
}

const truncate = (s: string, max = 22) =>
  s.length > max ? `${s.slice(0, max - 1)}…` : s;

export function TopClients() {
  const { data: rows, isError: error } = useQuery({
    queryKey: ["analytics", "top-clients", 5],
    queryFn: async ({ signal }): Promise<TopClientRow[]> => {
      const res = await fetch("/api/analytics/top-clients?limit=5", { signal });
      if (!res.ok) throw new Error("Failed to load top clients");
      return res.json();
    },
  });

  const height = Math.max(160, (rows?.length ?? 5) * 48);
  const anim = useChartAnimation(!!rows && rows.length > 0);
  const summary = rows?.length
    ? `Top ${rows.length} clients by approved quoted value: ${rows
        .map((r) => `${r.clientName} PKR ${Math.round(r.total).toLocaleString("en-US")} (${r.quoteCount} quotes)`)
        .join("; ")}.`
    : "";

  return (
    <ChartCard title="Top clients" subtitle="By approved quoted value">
      {error ? (
        <div className="flex h-[240px] items-center justify-center text-[13px] text-muted">
          Couldn&apos;t load top clients.
        </div>
      ) : rows === undefined ? (
        <div className="animate-pulse space-y-4" aria-busy="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-4 w-28 rounded bg-line" />
              <div
                className="h-5 rounded bg-line/70"
                style={{ width: `${80 - i * 12}%` }}
              />
            </div>
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="flex h-[240px] flex-col items-center justify-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-canvas">
            <Users size={22} className="text-muted" />
          </div>
          <p className="text-[15px] font-semibold text-text">
            No approved quotations yet
          </p>
          <p className="text-[13px] text-muted">
            Top clients will appear once quotes are approved.
          </p>
        </div>
      ) : (
        <div>
          <p className="sr-only">{summary}</p>
          <div
            style={{ height }}
            role="img"
            aria-label={`Horizontal bar chart. ${summary}`}
          >
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={rows}
              layout="vertical"
              margin={{ top: 0, right: 56, bottom: 0, left: 0 }}
              barCategoryGap={12}
            >
              <XAxis type="number" hide />
              <YAxis
                type="category"
                dataKey="clientName"
                width={150}
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 12, fill: COLORS.slate }}
                tickFormatter={(v: string) => truncate(v)}
              />
              <Tooltip
                cursor={{ fill: COLORS.brandSoft, opacity: 0.5 }}
                content={({ active, payload }) => {
                  const row = payload?.[0]?.payload as TopClientRow | undefined;
                  if (!active || !row) return null;
                  return (
                    <ChartTooltip
                      active
                      label={row.clientName}
                      payload={[
                        { name: "Approved total", value: row.total, color: COLORS.brand, dataKey: "total" },
                        { name: "Quotes", value: row.quoteCount, dataKey: "count" },
                      ]}
                      valueFormatter={(v, name) =>
                        name === "Quotes" ? v.toLocaleString("en-US") : `PKR ${v.toLocaleString("en-US")}`
                      }
                    />
                  );
                }}
              />
              <Bar
                dataKey="total"
                radius={[0, 6, 6, 0]}
                barSize={20}
                {...anim}
              >
                {rows.map((r, i) => (
                  <Cell
                    key={r.clientName + i}
                    fill={COLORS.brand}
                    fillOpacity={i === 0 ? 1 : 0.55}
                  />
                ))}
                <LabelList
                  dataKey="total"
                  position="right"
                  formatter={(v: unknown) => formatPKR(Number(v))}
                  style={{ fontSize: 12, fill: COLORS.slate }}
                  className="num"
                />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
          </div>
        </div>
      )}
    </ChartCard>
  );
}
