// app/api/delivery-challan/[id]/route.ts
import { NextRequest, NextResponse } from "next/server";
import { PrismaClient, DeliveryChallanStatus, DispatchMethod, Prisma } from "@prisma/client";

// Singleton Prisma client to avoid connection issues
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient };
const prisma = globalForPrisma.prisma ?? new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['query', 'error', 'warn'] : ['error'],
});
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma;

// Type definitions
interface DeliveryChallanItemUpdate {
  id?: string;
  productId: string;
  quantity: number | string;
  unit: string;
  unitPrice?: number;
  totalPrice?: number;
  description?: string | null;
}

interface DeliveryChallanUpdateInput {
  challanNumber: string;
  challanDate?: string;
  status: DeliveryChallanStatus;
  dispatchMethod: DispatchMethod;
  deliveryAddress: string;
  deliveredBy?: string | null;
  receivedBy?: string | null;
  deliveryTime?: string | null;
  referenceNumber?: string | null;
  orderNumber?: string | null;
  deliveryDate?: string | null;
  orderDate?: string | null;
  dispatchDate?: string | null;
  purchaseOrderId?: string | null;
  quotationId?: string | null;
  totalQuantity?: number;
  items?: DeliveryChallanItemUpdate[];
}

// Validation helpers
const isValidStatus = (status: string): status is DeliveryChallanStatus => {
  const validStatuses: DeliveryChallanStatus[] = [
    'DRAFT',
    'PENDING',
    'CONFIRMED',
    'IN_TRANSIT',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'PARTIALLY_DELIVERED'
  ];
  return validStatuses.includes(status as DeliveryChallanStatus);
};

const isValidDispatchMethod = (method: string): method is DispatchMethod => {
  const validMethods: DispatchMethod[] = [
    'SELF',
    'CARGO',
    'DAEWOO',
    'TCS',
    'CUSTOM_TRANSPORT'
  ];
  return validMethods.includes(method as DispatchMethod);
};

const parseQuantity = (quantity: number | string): number => {
  const parsed = typeof quantity === 'string' ? parseFloat(quantity) : quantity;
  if (isNaN(parsed) || parsed < 0) {
    throw new Error('Invalid quantity value');
  }
  return parsed;
};

// GET single delivery challan by ID
export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || typeof id !== 'string') {
      return NextResponse.json(
        { error: "Invalid challan ID" },
        { status: 400 }
      );
    }

    const challan = await prisma.deliveryChallan.findUnique({
      where: { id },
      include: {
        client: {
          select: {
            id: true,
            clientName: true,
            phone: true,
            email: true,
            address: true,
            city: true,
          }
        },
        purchaseOrder: {
          select: { 
            id: true, 
            poNumber: true, 
            poDate: true, 
            grandTotal: true 
          },
        },
        quotation: {
          select: {
            id: true,
            quoteNo: true,
            quoteDate: true,
            grandTotal: true,
          },
        },
        items: { 
          include: { 
            product: {
              select: {
                id: true,
                name: true,
                productCode: true,
                unit: true,
                stockQuantity: true,
                description: true,
              }
            } 
          },
          orderBy: {
            createdAt: 'asc'
          }
        },
      },
    });

    if (!challan) {
      return NextResponse.json(
        { error: "Delivery challan not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(challan, { status: 200 });
  } catch (error) {
    console.error("[GET /api/delivery-challan/[id]] Error:", error);
    
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      return NextResponse.json(
        { error: "Database error", code: error.code },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to fetch delivery challan" },
      { status: 500 }
    );
  }
}

// PUT (update) delivery challan
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || typeof id !== 'string') {
      return NextResponse.json(
        { error: "Invalid challan ID" },
        { status: 400 }
      );
    }

    const data: DeliveryChallanUpdateInput = await request.json();

    // Validate required fields
    if (!data.challanNumber?.trim()) {
      return NextResponse.json(
        { error: "Challan number is required" },
        { status: 400 }
      );
    }

    if (!data.deliveryAddress?.trim()) {
      return NextResponse.json(
        { error: "Delivery address is required" },
        { status: 400 }
      );
    }

    // Validate status
    if (data.status && !isValidStatus(data.status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: DRAFT, PENDING, CONFIRMED, IN_TRANSIT, OUT_FOR_DELIVERY, DELIVERED, PARTIALLY_DELIVERED` },
        { status: 400 }
      );
    }

    // Validate dispatch method
    if (data.dispatchMethod && !isValidDispatchMethod(data.dispatchMethod)) {
      return NextResponse.json(
        { error: `Invalid dispatch method. Must be one of: SELF, CARGO, DAEWOO, TCS, CUSTOM_TRANSPORT` },
        { status: 400 }
      );
    }

    // Validate items if provided
    if (data.items) {
      if (!Array.isArray(data.items) || data.items.length === 0) {
        return NextResponse.json(
          { error: "At least one item is required" },
          { status: 400 }
        );
      }

      // Validate each item
      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i];
        if (!item.productId) {
          return NextResponse.json(
            { error: `Item ${i + 1}: Product ID is required` },
            { status: 400 }
          );
        }
        try {
          parseQuantity(item.quantity);
        } catch {
          return NextResponse.json(
            { error: `Item ${i + 1}: Invalid quantity` },
            { status: 400 }
          );
        }
      }
    }

    // Calculate total quantity
    const totalQuantity = data.items
      ? data.items.reduce(
          (sum: number, item: DeliveryChallanItemUpdate) => 
            sum + parseQuantity(item.quantity),
          0
        )
      : undefined;

    // Use transaction for data consistency
    const challan = await prisma.$transaction(async (tx) => {
      // Check if challan exists
      const existingChallan = await tx.deliveryChallan.findUnique({
        where: { id },
        select: { id: true }
      });

      if (!existingChallan) {
        throw new Error('CHALLAN_NOT_FOUND');
      }

      // Update the challan
      return await tx.deliveryChallan.update({
        where: { id },
        data: {
          challanNumber: data.challanNumber.trim(),
          challanDate: data.challanDate ? new Date(data.challanDate) : undefined,
          orderDate: data.orderDate ? new Date(data.orderDate) : null,
          orderNumber: data.orderNumber?.trim() || null,
          referenceNumber: data.referenceNumber?.trim() || null,
          purchaseOrderId: data.purchaseOrderId || null,
          quotationId: data.quotationId || null,
          dispatchDate: data.dispatchDate ? new Date(data.dispatchDate) : null,
          dispatchMethod: data.dispatchMethod,
          deliveryAddress: data.deliveryAddress.trim(),
          deliveryDate: data.deliveryDate ? new Date(data.deliveryDate) : null,
          deliveryTime: data.deliveryTime?.trim() || null,
          deliveredBy: data.deliveredBy?.trim() || null,
          receivedBy: data.receivedBy?.trim() || null,
          // status: data.status,
          totalQuantity: totalQuantity ?? undefined,
          // Update items if provided
          ...(data.items && {
            items: {
              deleteMany: {}, // Remove all existing items
              create: data.items.map((item: DeliveryChallanItemUpdate) => ({
                productId: item.productId,
                quantity: parseQuantity(item.quantity),
                unit: item.unit.trim(),
                unitPrice: item.unitPrice || 0,
                totalPrice: item.totalPrice || 0,
                description: item.description?.trim() || null,
              })),
            },
          }),
        },
        include: {
          client: {
            select: {
              id: true,
              clientName: true,
              phone: true,
              email: true,
              address: true,
              city: true,
            }
          },
          purchaseOrder: {
            select: {
              id: true,
              poNumber: true,
              poDate: true,
              grandTotal: true,
            }
          },
          quotation: {
            select: {
              id: true,
              quoteNo: true,
              quoteDate: true,
              grandTotal: true,
            }
          },
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  productCode: true,
                  unit: true,
                  stockQuantity: true,
                  description: true,
                }
              },
            },
            orderBy: {
              createdAt: 'asc'
            }
          },
        },
      });
    });

    return NextResponse.json(challan, { status: 200 });
  } catch (error) {
    console.error("[PUT /api/delivery-challan/[id]] Error:", error);

    if (error instanceof Error && error.message === 'CHALLAN_NOT_FOUND') {
      return NextResponse.json(
        { error: "Delivery challan not found" },
        { status: 404 }
      );
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        return NextResponse.json(
          { error: "A delivery challan with this number already exists" },
          { status: 409 }
        );
      }
      if (error.code === 'P2003') {
        return NextResponse.json(
          { error: "Invalid reference: product, purchase order, or quotation not found" },
          { status: 400 }
        );
      }
      if (error.code === 'P2025') {
        return NextResponse.json(
          { error: "Delivery challan not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { error: "Database error", code: error.code },
        { status: 500 }
      );
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: "Invalid JSON in request body" },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Failed to update delivery challan" },
      { status: 500 }
    );
  }
}

// DELETE delivery challan
export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    if (!id || typeof id !== 'string') {
      return NextResponse.json(
        { error: "Invalid challan ID" },
        { status: 400 }
      );
    }

    // Use transaction to ensure related items are deleted
    await prisma.$transaction(async (tx) => {
      // Check if challan exists
      const challan = await tx.deliveryChallan.findUnique({
        where: { id },
        select: { id: true }
      });

      if (!challan) {
        throw new Error('CHALLAN_NOT_FOUND');
      }

      // Delete challan (items will be cascade deleted by Prisma)
      await tx.deliveryChallan.delete({
        where: { id },
      });
    });

    return NextResponse.json(
      { message: "Delivery challan deleted successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("[DELETE /api/delivery-challan/[id]] Error:", error);

    if (error instanceof Error && error.message === 'CHALLAN_NOT_FOUND') {
      return NextResponse.json(
        { error: "Delivery challan not found" },
        { status: 404 }
      );
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return NextResponse.json(
          { error: "Delivery challan not found" },
          { status: 404 }
        );
      }

      return NextResponse.json(
        { error: "Database error", code: error.code },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { error: "Failed to delete delivery challan" },
      { status: 500 }
    );
  }
}