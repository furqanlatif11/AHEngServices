export const COLORS = {
  brand: "#2457F5",
  brandSoft: "#EAF0FF",
  success: "#059669",
  warning: "#D97706",
  slate: "#64748B",
  grid: "#E6E9F0",
} as const;

const trim = (n: number) => n.toFixed(1).replace(/\.0$/, "");

// Compact PKR values: 1_200_000 -> "1.2M", 382_000 -> "382K", under 1000 -> plain
export function formatPKR(n: number): string {
  if (!Number.isFinite(n)) return "0";
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";

  if (abs >= 1_000_000_000) return `${sign}${trim(abs / 1_000_000_000)}B`;
  if (abs >= 1_000_000) return `${sign}${trim(abs / 1_000_000)}M`;
  if (abs >= 1_000) {
    const k = abs / 1_000;
    // avoid "1000K" when rounding up at the boundary
    return k >= 999.95
      ? `${sign}1M`
      : `${sign}${k >= 100 ? Math.round(k) : trim(k)}K`;
  }
  return `${sign}${Math.round(abs)}`;
}
