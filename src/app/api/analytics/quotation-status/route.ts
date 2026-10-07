import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/lib/authOptions";

export const dynamic = "force-dynamic";

// GET /api/analytics/quotation-status -> [{ status, count }]
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const groups = await prisma.quotation.groupBy({
      by: ["status"],
      _count: { _all: true },
    });

    return NextResponse.json(
      groups.map((g) => ({ status: g.status, count: g._count._all })),
    );
  } catch (error) {
    console.error("Error computing quotation status breakdown:", error);
    return NextResponse.json(
      { error: "Failed to compute quotation status breakdown" },
      { status: 500 },
    );
  }
}
