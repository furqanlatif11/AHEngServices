import { prisma } from "@/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const quotation = await prisma.quotation.findUnique({
      where: { id: params.id },
      include: { items: true },
    });
    if (!quotation) return NextResponse.json({ error: "Quotation not found" }, { status: 404 });
    return NextResponse.json(quotation);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch quotation" }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    await prisma.quotation.delete({
      where: { id: params.id },
    });
    return NextResponse.json({ message: "Quotation deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to delete quotation" }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  try {
    const body = await req.json();
    const updated = await prisma.quotation.update({
      where: { id: params.id },
      data: {
        quoteNo: body.quoteNo,
        quoteTo: body.quoteTo,
        quoteDate: new Date(body.quoteDate),
        validityDays: body.validityDays,
        discountPercent: body.discountPercent,
        subtotal: body.subtotal,
        discountAmount: body.discountAmount,
        grandTotal: body.grandTotal,
        message: body.message,
        status: body.status,
      },
    });
    return NextResponse.json(updated);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to update quotation" }, { status: 500 });
  }
}
