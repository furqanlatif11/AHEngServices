import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { prisma } from "@/lib/prisma";
import { authOptions } from "@/app/lib/authOptions";

export const dynamic = "force-dynamic";

// GET /api/analytics/stock-by-category
// -> [{ category, products, inStock }] sorted by product count, descending
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const groups = await prisma.product.groupBy({
      by: ["category", "inStock"],
      _count: { _all: true },
    });

    const map = new Map<string, { category: string; products: number; inStock: number }>();
    for (const g of groups) {
      const category = g.category?.trim() || "Uncategorized";
      const row = map.get(category) ?? { category, products: 0, inStock: 0 };
      row.products += g._count._all;
      if (g.inStock) row.inStock += g._count._all;
      map.set(category, row);
    }

    return NextResponse.json(
      [...map.values()].sort((a, b) => b.products - a.products),
    );
  } catch (error) {
    console.error("Error computing stock by category:", error);
    return NextResponse.json(
      { error: "Failed to compute stock by category" },
      { status: 500 },
    );
  }
}
