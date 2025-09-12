import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// GET all Purchase Orders
export async function GET() {
  try {
    const purchaseOrders = await prisma.purchaseOrder.findMany({
      include: {
        client: true,
        referenceQuote: true,
        attachments: true,
      },
      orderBy: { createdAt: "desc" },
    });
    return NextResponse.json(purchaseOrders);
  } catch (error) {
    console.error("Error fetching purchase orders:", error);
    return NextResponse.json({ error: "Failed to fetch purchase orders" }, { status: 500 });
  }
}

// CREATE Purchase Order
export async function POST(req: Request) {
  try {
    const body = await req.json();
    const {
      poNumber,
      poDate,
      referenceQuoteId,
      clientId,
      subTotal,
      gst,
      grandTotal,
      status,
      attachments,
    } = body;

    const newPO = await prisma.purchaseOrder.create({
      data: {
        poNumber,
        poDate: poDate ? new Date(poDate) : new Date(),
        referenceQuoteId: referenceQuoteId || null,
        clientId,
        subTotal: Number(subTotal),
        gst: Number(gst),
        grandTotal: Number(grandTotal),
        status: status || "PENDING",
        attachments: attachments
          ? {
              create: attachments.map((url: string) => ({ url })),
            }
          : undefined,
      },
      include: {
        client: true,
        referenceQuote: true,
        attachments: true,
      },
    });

    return NextResponse.json(newPO, { status: 201 });
  } catch (error) {
    console.error("Error creating purchase order:", error);
    return NextResponse.json({ error: "Failed to create purchase order" }, { status: 500 });
  }
}
