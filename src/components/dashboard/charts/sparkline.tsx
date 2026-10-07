"use client";

import { useQuery } from "@tanstack/react-query";
import { Line, LineChart, ResponsiveContainer } from "recharts";
import { COLORS } from "./chart-theme";
import { useChartAnimation } from "./use-chart-animation";

interface SparkPoint {
  date: string;
  count: number;
}

interface SparklineData {
  quotations: SparkPoint[];
  purchaseOrders: SparkPoint[];
}

interface SparklineProps {
  data: SparkPoint[];
  color?: string;
}

export function Sparkline({ data, color = COLORS.brand }: SparklineProps) {
  const anim = useChartAnimation(data.length > 0);
  const total = data.reduce((s, p) => s + p.count, 0);
  const summary = `${total} created over the last ${data.length} days.`;
  return (
    <div className="h-8 w-full" role="img" aria-label={`Trend line. ${summary}`}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 2, right: 2, bottom: 2, left: 2 }}>
          <Line
            type="monotone"
            dataKey="count"
            stroke={color}
            strokeWidth={1.5}
            dot={false}
            {...anim}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

// Both KPI cards share one cached request
async function loadSparklines(): Promise<SparklineData> {
  const res = await fetch("/api/analytics/kpi-sparklines");
  if (!res.ok) throw new Error("Failed to load sparklines");
  return res.json();
}

export function KpiSparkline({
  series,
  color,
}: {
  series: keyof SparklineData;
  color?: string;
}) {
  const query = useQuery({
    queryKey: ["analytics", "kpi-sparklines"],
    queryFn: loadSparklines,
  });
  const data = query.data?.[series];

  if (query.isError) return null;
  if (!data) return <div className="h-8 w-full animate-pulse rounded bg-line" />;

  // A flat zero line carries no information
  if (data.every((p) => p.count === 0)) return null;

  return (
    <div title="Created per day, last 14 days">
      <Sparkline data={data} color={color} />
    </div>
  );
}
