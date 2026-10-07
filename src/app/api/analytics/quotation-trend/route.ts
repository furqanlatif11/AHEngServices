import { NextResponse, type NextRequest } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/lib/authOptions";

export const dynamic = "force-dynamic";

const DAY_MS = 86_400_000;
// Pakistan has no DST, so a fixed UTC+5 offset buckets days correctly
const PKT_OFFSET_MS = 5 * 3_600_000;
const MAX_DAYS = 365;

function readInt(value: string | null, fallback: number) {
  if (value === null) return fallback;
  const n = Number(value);
  return Number.isInteger(n) ? n : NaN;
}

// GET /api/analytics/quotation-trend?days=30&offset=0
// `offset` shifts the window back by that many days (offset=days gives the previous period)
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const params = request.nextUrl.searchParams;
  const days = readInt(params.get("days"), 30);
  const offset = readInt(params.get("offset"), 0);

  if (!(days >= 1 && days <= MAX_DAYS) || !(offset >= 0 && offset <= MAX_DAYS * 2)) {
    return NextResponse.json(
      { error: `days must be 1-${MAX_DAYS} and offset 0-${MAX_DAYS * 2}` },
      { status: 400 },
    );
  }

  try {
    const now = Date.now();
    const todayStart =
      Math.floor((now + PKT_OFFSET_MS) / DAY_MS) * DAY_MS - PKT_OFFSET_MS;
    const end = todayStart + DAY_MS - offset * DAY_MS;
    const start = end - days * DAY_MS;

    const rows = await prisma.quotation.findMany({
      where: { createdAt: { gte: new Date(start), lt: new Date(end) } },
      select: { createdAt: true, grandTotal: true },
    });

    const buckets = new Map<string, { total: number; count: number }>();
    for (let i = 0; i < days; i++) {
      const key = new Date(start + i * DAY_MS + PKT_OFFSET_MS)
        .toISOString()
        .slice(0, 10);
      buckets.set(key, { total: 0, count: 0 });
    }

    for (const row of rows) {
      const key = new Date(row.createdAt.getTime() + PKT_OFFSET_MS)
        .toISOString()
        .slice(0, 10);
      const bucket = buckets.get(key);
      if (bucket) {
        bucket.total += row.grandTotal;
        bucket.count += 1;
      }
    }

    return NextResponse.json(
      Array.from(buckets, ([date, v]) => ({ date, ...v })),
    );
  } catch (error) {
    console.error("Error computing quotation trend:", error);
    return NextResponse.json(
      { error: "Failed to compute quotation trend" },
      { status: 500 },
    );
  }
}
