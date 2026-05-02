import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";
import { QuotationItem } from "@/types/quotation";

type RouteContext = {
  params: Promise<{ id: string }>;
};

export async function GET(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    const quotation = await prisma.quotation.findUnique({
      where: { id },
      include: {
        items: {
          orderBy: {
            id: "asc",
          },
        },
      },
    });

    if (!quotation) {
      return NextResponse.json(
        { error: "Quotation not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(quotation);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to fetch quotation" },
      { status: 500 }
    );
  }
}

export async function DELETE(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;

    await prisma.quotation.delete({ where: { id } });

    return NextResponse.json({ message: "Quotation deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { error: "Failed to delete quotation" },
      { status: 500 }
    );
  }
}

export async function PUT(req: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const body = await req.json();

    // First, delete all existing items
    await prisma.quotationItem.deleteMany({
      where: { quotationId: id },
    });

    // Then update quotation and recreate items in order
    const updated = await prisma.quotation.update({
      where: { id },
      data: {
        quoteNo: body.quoteNo,
        quoteTo: body.quoteTo,
        quoteDate: new Date(body.quoteDate),
        validityDays: body.validityDays,
        deliveryDays: body.deliveryDays,
        discountPercent: body.discountPercent,
        subtotal: body.subtotal,
        discountAmount: body.discountAmount,
        grandTotal: body.grandTotal,
        message: body.message,
        status: body.status,

        // Recreate items in the exact order they're sent
        items: {
          create: body.items.map((item: QuotationItem) => ({
            productId: item.productId,
            quantity: item.quantity,
            unit: item.unit,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
            name: item.name,
            description: item.description,
          })),
        },
      },
      include: {
        items: {
          orderBy: {
            id: "asc",
          },
        },
      },
    });

    return NextResponse.json(updated);
  } catch (error) {
    console.error("Failed to update quotation:", error);
    return NextResponse.json(
      { error: "Failed to update quotation" },
      { status: 500 }
    );
  }
}
