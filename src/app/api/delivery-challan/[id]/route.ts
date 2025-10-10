// app/api/delivery-challan/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();
// interface DeliveryChallanItemUpdate {
//   id?: string;
//   productId: string;
//   quantity: number | string;
//   unit: string;
//   description?: string | null;
// }
// interface DeliveryChallanUpdateInput {
//   challanNumber: string
//   challanDate?: string
//   status: string
//   dispatchMethod: string
//   deliveryAddress: string
//   deliveredBy?: string | null
//   receivedBy?: string | null
//   deliveryTime?: string | null
//   referenceNumber?: string | null
//   orderNumber?: string | null
//   deliveryDate?: string | null
//   orderDate?: string | null
//   dispatchDate?: string | null
//   purchaseOrderId?: string | null
//   totalQuantity: number
//   items?: DeliveryChallanItemUpdate[]
// }
// GET single delivery challan by ID
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    const challan = await prisma.deliveryChallan.findUnique({
      where: { id },
      include: {
        client: true,
        purchaseOrder: {
          select: { id: true, poNumber: true, poDate: true, grandTotal: true },
        },
        quotation: {
          select: {
            id: true,
            quoteNo: true,
            quoteDate: true,
            grandTotal: true,
          },
        },
        items: { include: { product: true } },
      },
    });

    if (!challan) {
      return NextResponse.json(
        { error: "Delivery challan not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(challan);
  } catch (error) {
    console.error("Error fetching delivery challan:", error);
    return NextResponse.json(
      { error: "Failed to fetch delivery challan" },
      { status: 500 }
    );
  }
}

// PUT (update) delivery challan
// PUT (update) delivery challan
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const data = await request.json();

    // Calculate total quantity if items are provided
    const totalQuantity = data.items
      ? data.items.reduce(
          (sum: number, item: { quantity: number }) => sum + item.quantity,
          0
        )
      : undefined;

    const challan = await prisma.deliveryChallan.update({
      where: { id },
      data: {
        challanNumber: data.challanNumber,
        challanDate: data.challanDate ? new Date(data.challanDate) : undefined,
        orderDate: data.orderDate ? new Date(data.orderDate) : null,
        orderNumber: data.orderNumber,
        referenceNumber: data.referenceNumber,
        purchaseOrderId: data.purchaseOrderId || null,
        quotationId: data.quotationId || null,
        dispatchDate: data.dispatchDate ? new Date(data.dispatchDate) : null,
        dispatchMethod: data.dispatchMethod,
        clientId: data.clientId,
        clientName: data.clientName,
        clientContact: data.clientContact,
        clientAddress: data.clientAddress,
        deliveryAddress: data.deliveryAddress,
        deliveryDate: data.deliveryDate ? new Date(data.deliveryDate) : null,
        deliveryTime: data.deliveryTime,
        deliveredBy: data.deliveredBy,
        receivedBy: data.receivedBy,
        status: data.status,
        totalQuantity: totalQuantity ?? undefined,
        items: data.items
          ? {
              deleteMany: {},
              create: data.items.map(
                (item: {
                  productId: string;
                  quantity: number;
                  unit: string;
                  unitPrice: number;
                  totalPrice: number;
                  description?: string;
                }) => ({
                  productId: item.productId,
                  quantity: item.quantity,
                  unit: item.unit,
                  unitPrice: item.unitPrice,
                  totalPrice: item.totalPrice,
                  description: item.description,
                })
              ),
            }
          : undefined,
      },
      include: {
        client: true,
        purchaseOrder: true,
        quotation: true,
        items: {
          include: {
            product: true,
          },
        },
      },
    });

    return NextResponse.json(challan);
  } catch (error) {
    console.error("Error updating delivery challan:", error);
    return NextResponse.json(
      { error: "Failed to update delivery challan" },
      { status: 500 }
    );
  }
}

// DELETE delivery challan
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    await prisma.deliveryChallan.delete({
      where: { id },
    });

    return NextResponse.json({
      message: "Delivery challan deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting delivery challan:", error);
    return NextResponse.json(
      { error: "Failed to delete delivery challan" },
      { status: 500 }
    );
  }
}
