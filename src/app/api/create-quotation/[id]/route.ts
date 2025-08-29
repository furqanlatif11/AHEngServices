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
      include: { items: true },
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

    // Expecting body.items[] like:
    // items: [
    //   { id: "itemId1", productId: "p1", quantity: 5, unitPrice: 100, totalPrice: 500, name: "Valve" },
    //   { id: "itemId2", productId: "p2", quantity: 2, unitPrice: 200, totalPrice: 400, name: "Transmitter" },
    // ]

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

        // Update QuotationItems
        items: {
          upsert: body.items.map((item: QuotationItem) => ({
            where: { id: item.id ?? "" }, // if new, no id
            update: {
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              totalPrice: item.totalPrice,
              name: item.name,
              description: item.description,
            },
            create: {
              productId: item.productId,
              quantity: item.quantity,
              unitPrice: item.unitPrice,
              totalPrice: item.totalPrice,
              name: item.name,
              description: item.description,
            },
          })),
        },
      },
      include: { items: true },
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
