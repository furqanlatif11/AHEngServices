"use client";

import { useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Bar,
  BarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Package } from "lucide-react";
import { ChartCard } from "./chart-card";
import { ChartTooltip } from "./chart-tooltip";
import { COLORS } from "./chart-theme";
import { useChartAnimation } from "./use-chart-animation";

interface CategoryRow {
  category: string;
  products: number;
  inStock: number;
}

interface Datum {
  category: string;
  inStock: number;
  other: number;
}

const SLATE_200 = "#E2E8F0";
const TOP_N = 6;

const truncate = (s: string, max = 22) =>
  s.length > max ? `${s.slice(0, max - 1)}…` : s;

export function StockByCategory() {
  const { data: rows, isError: error } = useQuery({
    queryKey: ["analytics", "stock-by-category"],
    queryFn: async ({ signal }): Promise<CategoryRow[]> => {
      const res = await fetch("/api/analytics/stock-by-category", { signal });
      if (!res.ok) throw new Error("Failed to load stock by category");
      return res.json();
    },
  });

  const data = useMemo<Datum[]>(() => {
    if (!rows) return [];
    const toDatum = (c: string, products: number, inStock: number): Datum => ({
      category: c,
      inStock,
      other: products - inStock,
    });
    const top = rows.slice(0, TOP_N).map((r) => toDatum(r.category, r.products, r.inStock));
    const rest = rows.slice(TOP_N);
    if (rest.length > 0) {
      top.push(
        toDatum(
          "Other",
          rest.reduce((s, r) => s + r.products, 0),
          rest.reduce((s, r) => s + r.inStock, 0),
        ),
      );
    }
    return top;
  }, [rows]);

  const height = Math.max(160, data.length * 40);
  const anim = useChartAnimation(!!rows && rows.length > 0);
  const summary = data.length
    ? `Stock by category: ${data
        .map((d) => `${d.category} ${d.inStock} in stock of ${d.inStock + d.other}`)
        .join("; ")}.`
    : "";

  return (
    <ChartCard title="Stock by category" subtitle="In stock vs. other">
      {error ? (
        <div className="flex h-[240px] items-center justify-center text-[13px] text-muted">
          Couldn&apos;t load stock by category.
        </div>
      ) : rows === undefined ? (
        <div className="animate-pulse space-y-4" aria-busy="true">
          {[0, 1, 2, 3, 4].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-4 w-28 rounded bg-line" />
              <div
                className="h-5 rounded bg-line/70"
                style={{ width: `${85 - i * 10}%` }}
              />
            </div>
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="flex h-[240px] flex-col items-center justify-center text-center">
          <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-canvas">
            <Package size={22} className="text-muted" />
          </div>
          <p className="text-[15px] font-semibold text-text">No products yet</p>
          <p className="text-[13px] text-muted">
            Stock levels will appear once products are added.
          </p>
        </div>
      ) : (
        <div>
          <p className="sr-only">{summary}</p>
          <div
            style={{ height }}
            role="img"
            aria-label={`Stacked bar chart. ${summary}`}
          >
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={data}
                layout="vertical"
                margin={{ top: 0, right: 8, bottom: 0, left: 0 }}
                barCategoryGap={10}
              >
                <XAxis type="number" hide />
                <YAxis
                  type="category"
                  dataKey="category"
                  width={150}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 12, fill: COLORS.slate }}
                  tickFormatter={(v: string) => truncate(v)}
                />
                <Tooltip
                  cursor={{ fill: COLORS.brandSoft, opacity: 0.5 }}
                  content={({ active, payload, label }) => (
                    <ChartTooltip
                      active={active}
                      label={label}
                      payload={payload?.map((p) => ({
                        name: p.name,
                        value: p.value as number,
                        color: p.name === "In stock" ? COLORS.success : SLATE_200,
                        dataKey: p.dataKey as string,
                      }))}
                      valueFormatter={(v) => v.toLocaleString("en-US")}
                    />
                  )}
                />
                <Bar
                  dataKey="inStock"
                  name="In stock"
                  stackId="s"
                  fill={COLORS.success}
                  barSize={18}
                  radius={[6, 0, 0, 6]}
                  {...anim}
                />
                <Bar
                  dataKey="other"
                  name="Other"
                  stackId="s"
                  fill={SLATE_200}
                  barSize={18}
                  radius={[0, 6, 6, 0]}
                  {...anim}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-3 flex items-center gap-4 text-[12px] text-muted">
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: COLORS.success }} />
              In stock
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: SLATE_200 }} />
              Other
            </span>
          </div>
        </div>
      )}
    </ChartCard>
  );
}
