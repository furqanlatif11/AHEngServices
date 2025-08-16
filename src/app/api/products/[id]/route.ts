import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

interface Params {
  id: string;
}

// DELETE handler
export async function DELETE(
  req: Request,
  context: { params: Params }
) {
  try {
    const { id } = context.params;
    await prisma.product.delete({ where: { id } });
    return NextResponse.json({ message: "Deleted successfully" });
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete product" }, { status: 500 });
  }
}

// PUT handler
export async function PUT(
  req: Request,
  context: { params: Params }
) {
  try {
    const { id } = context.params;
    const body: {
      name: string;
      description?: string | null;
      category?: string | null;
      price: number;
      supplier?: string | null;
      location?: string | null;
      condition?: string | null;
      inStock: boolean;
    } = await req.json();

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        description: body.description ?? null,
        category: body.category ?? null,
        price: body.price,
        supplier: body.supplier ?? null,
        location: body.location ?? null,
        condition: body.condition ?? null,
        inStock: body.inStock,
      },
    });

    return NextResponse.json(updatedProduct);
  } catch (err: unknown) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update product" }, { status: 500 });
  }
}
