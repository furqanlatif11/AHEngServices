import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock product data - replace with your actual data source
  const product = {
    id,
    name: `Product ${id}`,
    price: 99.99,
    description: `Description for product ${id}`,
  }

  return NextResponse.json(product)
}

export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();

    const updatedProduct = await prisma.product.update({
      where: { id },
      data: {
        name: body.name,
        category: body.category,
        price: body.price,
        description: body.description,
        supplier: body.supplier,
        location: body.location,
        condition: body.condition,
        inStock: body.inStock,
      },
    });

    return NextResponse.json(updatedProduct);
  } catch (error) {
    console.error("Failed to update product", error);
    return NextResponse.json(
      { error: "Failed to update product" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> } // ✅ Make params a Promise
) {
  try {
    // ✅ Await the params Promise
    const { id } = await params;

    const product = await prisma.product.findUnique({
      where: { id },
    });

    if (!product) {
      return NextResponse.json(
        { error: "Product not found" },
        { status: 404 }
      );
    }

    await prisma.product.delete({
      where: { id },
    });

    return NextResponse.json(
      { success: true, message: "Product deleted successfully" },
      { status: 200 }
    );
  } catch (error: unknown) {
    console.error("DELETE /api/products/[id] error:", error);

    const message =
      error instanceof Error ? error.message : "Failed to delete product";

    return NextResponse.json({ error: message }, { status: 500 });
  }
}