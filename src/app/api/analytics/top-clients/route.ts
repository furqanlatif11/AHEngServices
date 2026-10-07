import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/lib/authOptions";

export const dynamic = "force-dynamic";

// GET /api/analytics/top-clients?limit=5
// -> [{ clientName, total, quoteCount }] by approved quoted value, descending
export async function GET(request: NextRequest) {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const raw = Number(request.nextUrl.searchParams.get("limit") ?? 5);
  const limit = Number.isInteger(raw) && raw >= 1 && raw <= 20 ? raw : 5;

  try {
    const groups = await prisma.quotation.groupBy({
      by: ["clientId"],
      where: { status: { equals: "approved", mode: "insensitive" } },
      _sum: { grandTotal: true },
      _count: { _all: true },
      orderBy: { _sum: { grandTotal: "desc" } },
      take: limit,
    });

    const clients = await prisma.client.findMany({
      where: { id: { in: groups.map((g) => g.clientId) } },
      select: { id: true, clientName: true },
    });
    const names = new Map(clients.map((c) => [c.id, c.clientName]));

    return NextResponse.json(
      groups.map((g) => ({
        clientName: names.get(g.clientId) ?? "Unknown",
        total: g._sum.grandTotal ?? 0,
        quoteCount: g._count._all,
      })),
    );
  } catch (error) {
    console.error("Error computing top clients:", error);
    return NextResponse.json(
      { error: "Failed to compute top clients" },
      { status: 500 },
    );
  }
}
