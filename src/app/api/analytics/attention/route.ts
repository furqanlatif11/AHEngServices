import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/lib/authOptions";

export const dynamic = "force-dynamic";

const DAY_MS = 86_400_000;
const STALE_DAYS = 3;

// GET /api/analytics/attention
// -> { pendingQuotes: { count, oldest: [{ quoteNo, client, ageDays }] } }
// Low-stock is intentionally absent: Product has no reorder-level field.
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const now = Date.now();
    const where = {
      status: { equals: "pending", mode: "insensitive" as const },
      createdAt: { lt: new Date(now - STALE_DAYS * DAY_MS) },
    };

    const [count, oldest] = await Promise.all([
      prisma.quotation.count({ where }),
      prisma.quotation.findMany({
        where,
        orderBy: { createdAt: "asc" },
        take: 3,
        select: { quoteNo: true, quoteTo: true, createdAt: true },
      }),
    ]);

    return NextResponse.json({
      pendingQuotes: {
        count,
        oldest: oldest.map((q) => ({
          quoteNo: q.quoteNo,
          client: q.quoteTo,
          ageDays: Math.floor((now - q.createdAt.getTime()) / DAY_MS),
        })),
      },
    });
  } catch (error) {
    console.error("Error computing attention items:", error);
    return NextResponse.json(
      { error: "Failed to compute attention items" },
      { status: 500 },
    );
  }
}
