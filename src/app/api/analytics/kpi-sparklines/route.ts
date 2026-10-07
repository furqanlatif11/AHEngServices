import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/lib/authOptions";

export const dynamic = "force-dynamic";

const DAY_MS = 86_400_000;
// Pakistan has no DST, so a fixed UTC+5 offset buckets days correctly
const PKT_OFFSET_MS = 5 * 3_600_000;
const DAYS = 14;

// GET /api/analytics/kpi-sparklines
// -> { quotations: [{ date, count }], purchaseOrders: [{ date, count }] } for the last 14 days
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const todayStart =
      Math.floor((Date.now() + PKT_OFFSET_MS) / DAY_MS) * DAY_MS - PKT_OFFSET_MS;
    const end = todayStart + DAY_MS;
    const start = end - DAYS * DAY_MS;
    const where = { createdAt: { gte: new Date(start), lt: new Date(end) } };

    const [quotes, orders] = await Promise.all([
      prisma.quotation.findMany({ where, select: { createdAt: true } }),
      prisma.purchaseOrder.findMany({ where, select: { createdAt: true } }),
    ]);

    const keyOf = (ms: number) =>
      new Date(ms + PKT_OFFSET_MS).toISOString().slice(0, 10);

    const bucket = (rows: { createdAt: Date }[]) => {
      const map = new Map<string, number>();
      for (let i = 0; i < DAYS; i++) map.set(keyOf(start + i * DAY_MS), 0);
      for (const r of rows) {
        const k = keyOf(r.createdAt.getTime());
        if (map.has(k)) map.set(k, (map.get(k) ?? 0) + 1);
      }
      return Array.from(map, ([date, count]) => ({ date, count }));
    };

    return NextResponse.json({
      quotations: bucket(quotes),
      purchaseOrders: bucket(orders),
    });
  } catch (error) {
    console.error("Error computing KPI sparklines:", error);
    return NextResponse.json(
      { error: "Failed to compute KPI sparklines" },
      { status: 500 },
    );
  }
}
