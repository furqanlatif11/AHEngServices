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
      include: {
        client: true,
        referenceQuote: true,
        attachments: true,
      },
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

// ✅ UPDATE a PO (Full update)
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
        deliveryDate: body.deliveryDate ? new Date(body.deliveryDate) : undefined,
      },
      include: {
        client: true,
        referenceQuote: true,
        attachments: true,
      },
    });

    return NextResponse.json(updatedPO);
  } catch (error) {
    console.error("Error updating purchase order:", error);
    return NextResponse.json({ error: "Failed to update purchase order" }, { status: 500 });
  }
}

// ✅ PATCH a PO (Partial update)
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await req.json();
    console.log("PATCH request body:", body); // Debug log
    
    // Validate required fields
    if (!params.id) {
      return NextResponse.json({ error: "PO ID is required" }, { status: 400 });
    }

    // Check if PO exists
    const existingPO = await prisma.purchaseOrder.findUnique({
      where: { id: params.id },
    });

    if (!existingPO) {
      return NextResponse.json({ error: "Purchase order not found" }, { status: 404 });
    }

    // Prepare update data - only include fields that exist in your schema
    const dataToUpdate: any = {};
    
    // Only include fields that are actually in your Prisma schema
    if (body.poNumber !== undefined) dataToUpdate.poNumber = body.poNumber;
    if (body.status !== undefined) dataToUpdate.status = body.status;
    if (body.subTotal !== undefined) dataToUpdate.subTotal = parseFloat(body.subTotal) || 0;
    if (body.gst !== undefined) dataToUpdate.gst = parseFloat(body.gst) || 0;
    if (body.grandTotal !== undefined) dataToUpdate.grandTotal = parseFloat(body.grandTotal) || 0;
    
    // Handle date fields carefully
    if (body.poDate) {
      try {
        dataToUpdate.poDate = new Date(body.poDate);
      } catch (e) {
        console.error("Invalid poDate:", body.poDate);
        return NextResponse.json({ error: "Invalid PO date format" }, { status: 400 });
      }
    }
    
    // Only include deliveryDate if it exists in your schema
    if (body.deliveryDate) {
      try {
        dataToUpdate.deliveryDate = new Date(body.deliveryDate);
      } catch (e) {
        console.error("Invalid deliveryDate:", body.deliveryDate);
        return NextResponse.json({ error: "Invalid delivery date format" }, { status: 400 });
      }
    }

    // Skip description field since it doesn't exist in your schema
    // If you want to add it, you need to add it to your Prisma schema first

    console.log("Data to update:", dataToUpdate); // Debug log

    // Update the purchase order
    const updatedPO = await prisma.purchaseOrder.update({
      where: { id: params.id },
      data: dataToUpdate,
      include: {
        client: true,
        referenceQuote: true,
        attachments: true,
      },
    });

    console.log("Updated PO:", updatedPO); // Debug log
    return NextResponse.json(updatedPO);
  } catch (error) {
    console.error("Detailed error updating purchase order:", error);
    
    // Return more specific error information
    if (error.code === 'P2002') {
      return NextResponse.json({ error: "A purchase order with this number already exists" }, { status: 400 });
    }
    
    if (error.code === 'P2025') {
      return NextResponse.json({ error: "Purchase order not found" }, { status: 404 });
    }
    
    return NextResponse.json({ 
      error: "Failed to update purchase order", 
      details: error.message,
      code: error.code 
    }, { status: 500 });
  }
}

// ✅ DELETE a PO
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    // First delete related attachments if any (if they exist as separate records)
    await prisma.pOAttachment.deleteMany({
      where: { purchaseOrderId: params.id },
    });

    // Then delete the purchase order
    await prisma.purchaseOrder.delete({
      where: { id: params.id },
    });

    return NextResponse.json({ message: "Purchase order deleted successfully" });
  } catch (error) {
    console.error("Error deleting purchase order:", error);
    return NextResponse.json({ error: "Failed to delete purchase order" }, { status: 500 });
  }
}