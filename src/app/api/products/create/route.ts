// app/api/products/route.ts
import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const products = await prisma.product.findMany({
  orderBy: {
    updatedAt: "desc", // latest updated first
  },
})
    return NextResponse.json(products);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch products" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const product = await prisma.product.create({
      data: {
        name: body.name,
        description: body.description || null,
        // remove `category` if it's not in DB yet, or add it properly via migration
        category: body.category || null,
        price: body.price,
        supplier: body.supplier || null,
        location: body.location || null,
        condition: body.condition || null,
        inStock: body.inStock,
      },
    });

    return NextResponse.json(product);
  } catch (err: unknown) {
  let errorMessage = "Unknown error";

  if (err instanceof Error) {
    errorMessage = err.message;
  }

  console.error("Failed to create product", errorMessage);

  return NextResponse.json(
    { error: "Failed to create product", details: errorMessage },
    { status: 500 }
  );
}
}
