import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// ✅ GET a single PO
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const po = await prisma.purchaseOrder.findUnique({
      where: { id: params.id },
    });

    if (!po) {
      return NextResponse.json({ error: "Purchase order not found" }, { status: 404 });
    }

    return NextResponse.json(po);
  } catch (error) {
    console.error("Error fetching purchase order:", error);
    return NextResponse.json({ error: "Failed to fetch purchase order" }, { status: 500 });
  }
}

// ✅ UPDATE a PO
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();

    const updatedPO = await prisma.purchaseOrder.update({
      where: { id: params.id },
      data: {
        ...body,
        poDate: body.poDate ? new Date(body.poDate) : undefined,
      },
    });

    return NextResponse.json(updatedPO);
  } catch (error) {
    console.error("Error updating purchase order:", error);
    return NextResponse.json({ error: "Failed to update purchase order" }, { status: 500 });
  }
}

// ✅ DELETE a PO
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    await prisma.purchaseOrder.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: "Purchase order deleted successfully" });
  } catch (error) {
    console.error("Error deleting purchase order:", error);
    return NextResponse.json({ error: "Failed to delete purchase order" }, { status: 500 });
  }
}
