import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type {
  PurchaseOrderStatus,
  PaymentTerm,
  PaymentMode,
} from "@prisma/client";
import type { PurchaseOrder } from "@prisma/client";

// Type definitions
interface PaymentData {
  id?: string;
  paymentTerm: PaymentTerm;
  mode: PaymentMode;
  referenceNumber?: string | null;
  amount: number;
  paymentDate?: string | Date;
}

interface AttachmentData {
  url: string;
  name?: string | null;
  type?: string | null;
}

interface UpdatePORequest {
  poNumber?: string;
  poDate?: string;
  referenceQuoteId?: string | null;
  clientId?: string;
  subTotal?: number;
  gst?: number;
  grandTotal?: number;
  status?: PurchaseOrderStatus;
  deliveryDate?: string | null;
  attachments?: AttachmentData[];
  payments?: PaymentData[];
}

// Validation helper functions
const validatePaymentTerm = (term: string): term is PaymentTerm => {
  return ["FULL_ADVANCE", "HALF_ADVANCE", "AFTER_DELIVERY", "CUSTOM"].includes(
    term
  );
};

const validatePaymentMode = (mode: string): mode is PaymentMode => {
  return ["ONLINE", "CHEQUE", "CASH"].includes(mode);
};

const validatePOStatus = (status: string): status is PurchaseOrderStatus => {
  return ["PENDING", "APPROVED", "REJECTED", "COMPLETED"].includes(status);
};

// Helper to safely parse date
const parseDate = (dateString: string | null | undefined): Date | undefined => {
  if (!dateString) return undefined;
  try {
    const date = new Date(dateString);
    return isNaN(date.getTime()) ? undefined : date;
  } catch {
    return undefined;
  }
};

// ✅ GET a single PO
export async function GET(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      return NextResponse.json(
        { error: "Purchase Order ID is required" },
        { status: 400 }
      );
    }

    const po = await prisma.purchaseOrder.findUnique({
      where: { id: params.id },
      include: {
        client: {
          select: {
            id: true,
            clientName: true,
            contactPerson: true,
            email: true,
            phone: true,
            address: true,
            city: true,
            country: true,
          },
        },
        referenceQuote: {
          select: {
            id: true,
            quoteNo: true,
            grandTotal: true,
            createdAt: true,
            validityDays: true,
          },
        },
        attachments: {
          select: {
            id: true,
            url: true,

            uploadedAt: true,
          },
        },
        payments: {
          select: {
            id: true,
            paymentDate: true,
            paymentTerm: true,
            mode: true,
            referenceNumber: true,
            amount: true,
            createdAt: true,
          },
          orderBy: {
            createdAt: "desc",
          },
        },
      },
    });

    if (!po) {
      return NextResponse.json(
        { error: "Purchase order not found" },
        { status: 404 }
      );
    }

    return NextResponse.json(po);
  } catch (error) {
    console.error("Error fetching purchase order:", error);
    return NextResponse.json(
      { error: "Failed to fetch purchase order" },
      { status: 500 }
    );
  }
}

// ✅ UPDATE a PO (Full update with PUT) - OPTIMIZED VERSION
export async function PUT(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      return NextResponse.json(
        { error: "Purchase Order ID is required" },
        { status: 400 }
      );
    }

    const body: UpdatePORequest = await req.json();

    // Check if PO exists
    const existingPO = await prisma.purchaseOrder.findUnique({
      where: { id: params.id },
      select: {
        id: true,
        poNumber: true,
        payments: { select: { id: true } },
        attachments: { select: { id: true } },
      },
    });

    if (!existingPO) {
      return NextResponse.json(
        { error: "Purchase order not found" },
        { status: 404 }
      );
    }

    // Validate inputs if provided
    if (body.poNumber && body.poNumber !== existingPO.poNumber) {
      const duplicatePO = await prisma.purchaseOrder.findUnique({
        where: { poNumber: body.poNumber.trim() },
        select: { id: true },
      });

      if (duplicatePO) {
        return NextResponse.json(
          { error: "PO Number already exists" },
          { status: 400 }
        );
      }
    }

    if (body.status && !validatePOStatus(body.status)) {
      return NextResponse.json(
        { error: "Invalid purchase order status" },
        { status: 400 }
      );
    }

    // Validate payments if provided
    if (body.payments) {
      for (let i = 0; i < body.payments.length; i++) {
        const payment = body.payments[i];

        if (!validatePaymentTerm(payment.paymentTerm)) {
          return NextResponse.json(
            { error: `Invalid payment term for payment ${i + 1}` },
            { status: 400 }
          );
        }

        if (!validatePaymentMode(payment.mode)) {
          return NextResponse.json(
            { error: `Invalid payment mode for payment ${i + 1}` },
            { status: 400 }
          );
        }

        const paymentAmount = Number(payment.amount);
        if (isNaN(paymentAmount) || paymentAmount <= 0) {
          return NextResponse.json(
            { error: `Valid amount is required for payment ${i + 1}` },
            { status: 400 }
          );
        }

        if (payment.mode !== "CASH" && !payment.referenceNumber?.trim()) {
          return NextResponse.json(
            {
              error: `Reference number is required for ${
                payment.mode
              } payment ${i + 1}`,
            },
            { status: 400 }
          );
        }
      }
    }

    // Use transaction with increased timeout and optimized approach
    const updatedPO = await prisma.$transaction(
      async (tx) => {
        // 1. Update main PO data first (fastest operation)
        const poData: Partial<PurchaseOrder> = {
          updatedAt: new Date(),
          // Add other fields conditionally below
        };

        if (body.poNumber !== undefined) poData.poNumber = body.poNumber.trim();
        if (body.poDate !== undefined) poData.poDate = parseDate(body.poDate);
        
        if (body.referenceQuoteId !== undefined)
          poData.referenceQuoteId = body.referenceQuoteId;
        if (body.clientId !== undefined) poData.clientId = body.clientId;
        if (body.subTotal !== undefined)
          poData.subTotal = Number(body.subTotal);
        if (body.gst !== undefined) poData.gst = Number(body.gst);
        if (body.grandTotal !== undefined)
          poData.grandTotal = Number(body.grandTotal);
        if (body.status !== undefined) poData.status = body.status;

        await tx.purchaseOrder.update({
          where: { id: params.id },
          data: poData,
        });

        // 2. Handle payments update if provided
        if (body.payments !== undefined) {
          // Delete and recreate payments
          await tx.payment.deleteMany({
            where: { purchaseOrderId: params.id },
          });

          if (body.payments.length > 0) {
            await tx.payment.createMany({
              data: body.payments.map((payment: PaymentData) => ({
                purchaseOrderId: params.id,
                paymentTerm: payment.paymentTerm,
                mode: payment.mode,
                referenceNumber: payment.referenceNumber?.trim() || null,
                amount: Number(payment.amount),
                paymentDate:
                  parseDate(payment.paymentDate?.toString()) || new Date(),
              })),
            });
          }
        }

        // 3. Handle attachments update if provided
        if (body.attachments !== undefined) {
          // Delete and recreate attachments
          await tx.pOAttachment.deleteMany({
            where: { purchaseOrderId: params.id },
          });

          if (body.attachments.length > 0) {
            await tx.pOAttachment.createMany({
              data: body.attachments.map((attachment: AttachmentData) => ({
                purchaseOrderId: params.id,
                url: attachment.url.trim(),
                name: attachment.name?.trim() || null,
                type: attachment.type?.trim() || null,
              })),
            });
          }
        }

        // 4. Return the updated PO with all relations (final operation)
        return await tx.purchaseOrder.findUnique({
          where: { id: params.id },
          include: {
            client: {
              select: {
                id: true,
                clientName: true,
                contactPerson: true,
                email: true,
                phone: true,
              },
            },
            referenceQuote: {
              select: {
                id: true,
                quoteNo: true,
                grandTotal: true,
                createdAt: true,
              },
            },
            attachments: {
              select: {
                id: true,
                url: true,

                uploadedAt: true,
              },
            },
            payments: {
              select: {
                id: true,
                paymentDate: true,
                paymentTerm: true,
                mode: true,
                referenceNumber: true,
                amount: true,
                createdAt: true,
              },
              orderBy: {
                createdAt: "desc",
              },
            },
          },
        });
      },
      {
        maxWait: 10000, // Maximum time to wait for a transaction slot (10s)
        timeout: 15000, // Maximum time for the transaction to run (15s)
      }
    );

    return NextResponse.json(updatedPO);
  } catch (error) {
    console.error("Error updating purchase order:", error);

    if (error && typeof error === "object" && "code" in error) {
      switch (error.code) {
        case "P2002":
          return NextResponse.json(
            { error: "A purchase order with this number already exists" },
            { status: 400 }
          );
        case "P2025":
          return NextResponse.json(
            { error: "Purchase order not found" },
            { status: 404 }
          );
        case "P2003":
          return NextResponse.json(
            { error: "Invalid reference to client or quotation" },
            { status: 400 }
          );
        default:
          console.error(`Prisma error code: ${error.code}`);
      }
    }

    return NextResponse.json(
      { error: "Failed to update purchase order" },
      { status: 500 }
    );
  }
}

// ✅ PATCH a PO (Partial update) - OPTIMIZED VERSION
export async function PATCH(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      return NextResponse.json(
        { error: "Purchase Order ID is required" },
        { status: 400 }
      );
    }

    const body = await req.json();

    // Check if PO exists
    const existingPO = await prisma.purchaseOrder.findUnique({
      where: { id: params.id },
      select: { id: true, poNumber: true },
    });

    if (!existingPO) {
      return NextResponse.json(
        { error: "Purchase order not found" },
        { status: 404 }
      );
    }

    // Pre-validate before transaction to save time
    if (body.poNumber && body.poNumber.trim() !== existingPO.poNumber) {
      const duplicatePO = await prisma.purchaseOrder.findUnique({
        where: { poNumber: body.poNumber.trim() },
        select: { id: true },
      });

      if (duplicatePO) {
        return NextResponse.json(
          { error: "PO Number already exists" },
          { status: 400 }
        );
      }
    }

    // Validate payments if provided
    if (body.payments) {
      for (let i = 0; i < body.payments.length; i++) {
        const payment = body.payments[i];

        if (!validatePaymentTerm(payment.paymentTerm)) {
          return NextResponse.json(
            { error: `Invalid payment term for payment ${i + 1}` },
            { status: 400 }
          );
        }

        if (!validatePaymentMode(payment.mode)) {
          return NextResponse.json(
            { error: `Invalid payment mode for payment ${i + 1}` },
            { status: 400 }
          );
        }

        const paymentAmount = Number(payment.amount);
        if (isNaN(paymentAmount) || paymentAmount <= 0) {
          return NextResponse.json(
            { error: `Valid amount is required for payment ${i + 1}` },
            { status: 400 }
          );
        }

        if (payment.mode !== "CASH" && !payment.referenceNumber?.trim()) {
          return NextResponse.json(
            {
              error: `Reference number is required for ${
                payment.mode
              } payment ${i + 1}`,
            },
            { status: 400 }
          );
        }
      }
    }

    // Option 1: Use optimized transaction
    const updatedPO = await prisma.$transaction(
      async (tx) => {
        // Prepare update data - only include valid PO fields
        const dataToUpdate: Partial<PurchaseOrder> = {
          updatedAt: new Date(),
          // Add other fields conditionally below
        };

        // Build update object first (faster)
        if (body.poNumber !== undefined) {
          dataToUpdate.poNumber = body.poNumber.trim();
        }

        if (body.status !== undefined) {
          if (!validatePOStatus(body.status)) {
            throw new Error("Invalid purchase order status");
          }
          dataToUpdate.status = body.status;
        }

       

        if (body.subTotal !== undefined) {
          const subTotal = Number(body.subTotal);
          if (isNaN(subTotal) || subTotal < 0) {
            throw new Error("Invalid subtotal value");
          }
          dataToUpdate.subTotal = subTotal;
        }

        if (body.gst !== undefined) {
          const gst = Number(body.gst);
          if (isNaN(gst) || gst < 0) {
            throw new Error("Invalid GST value");
          }
          dataToUpdate.gst = gst;
        }

        if (body.grandTotal !== undefined) {
          const grandTotal = Number(body.grandTotal);
          if (isNaN(grandTotal) || grandTotal < 0) {
            throw new Error("Invalid grand total value");
          }
          dataToUpdate.grandTotal = grandTotal;
        }

        if (body.poDate !== undefined) {
          const parsedDate = parseDate(body.poDate);
          dataToUpdate.poDate = parsedDate || undefined;
          if (body.poDate && !parsedDate) {
            throw new Error("Invalid PO date format");
          }
        }

        // Update main PO first
        await tx.purchaseOrder.update({
          where: { id: params.id },
          data: dataToUpdate,
        });

        // Handle payments update if provided
        if (body.payments !== undefined) {
          await tx.payment.deleteMany({
            where: { purchaseOrderId: params.id },
          });

          if (body.payments.length > 0) {
            await tx.payment.createMany({
              data: body.payments.map((payment: PaymentData) => ({
                purchaseOrderId: params.id,
                paymentTerm: payment.paymentTerm,
                mode: payment.mode,
                referenceNumber: payment.referenceNumber?.trim() || null,
                amount: Number(payment.amount),
                paymentDate:
                  parseDate(payment.paymentDate?.toString()) || new Date(),
              })),
            });
          }
        }

        // Update attachments if provided
        if (body.attachments !== undefined) {
          await tx.pOAttachment.deleteMany({
            where: { purchaseOrderId: params.id },
          });

          if (body.attachments.length > 0) {
            await tx.pOAttachment.createMany({
              data: body.attachments.map((attachment: AttachmentData) => ({
                purchaseOrderId: params.id,
                url: attachment.url?.trim(),
                name: attachment.name?.trim() || null,
                type: attachment.type?.trim() || null,
              })),
            });
          }
        }

        // Final fetch with includes
        return await tx.purchaseOrder.findUnique({
          where: { id: params.id },
          include: {
            client: {
              select: {
                id: true,
                clientName: true,
                contactPerson: true,
                email: true,
                phone: true,
              },
            },
            referenceQuote: {
              select: {
                id: true,
                quoteNo: true,
                grandTotal: true,
                createdAt: true,
              },
            },
            attachments: {
              select: {
                id: true,
                url: true,

                uploadedAt: true,
              },
            },
            payments: {
              select: {
                id: true,
                paymentDate: true,
                paymentTerm: true,
                mode: true,
                referenceNumber: true,
                amount: true,
                createdAt: true,
              },
              orderBy: {
                createdAt: "desc",
              },
            },
          },
        });
      },
      {
        maxWait: 10000, // 10 seconds max wait
        timeout: 15000, // 15 seconds max execution
      }
    );

    return NextResponse.json(updatedPO);
  } catch (error) {
    console.error("Error partially updating purchase order:", error);

    if (error && typeof error === "object" && "code" in error) {
      switch (error.code) {
        case "P2002":
          return NextResponse.json(
            { error: "A purchase order with this number already exists" },
            { status: 400 }
          );
        case "P2025":
          return NextResponse.json(
            { error: "Purchase order not found" },
            { status: 404 }
          );
        case "P2003":
          return NextResponse.json(
            { error: "Invalid reference to client or quotation" },
            { status: 400 }
          );
        default:
          console.error(`Prisma error code: ${error.code}`);
      }
    }

    // Handle thrown errors from validation
    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Failed to update purchase order" },
      { status: 500 }
    );
  }
}

// ✅ DELETE a PO
export async function DELETE(
  req: Request,
  { params }: { params: { id: string } }
) {
  try {
    if (!params.id) {
      return NextResponse.json(
        { error: "Purchase Order ID is required" },
        { status: 400 }
      );
    }

    // Check if PO exists
    const existingPO = await prisma.purchaseOrder.findUnique({
      where: { id: params.id },
      select: { id: true, poNumber: true },
    });

    if (!existingPO) {
      return NextResponse.json(
        { error: "Purchase order not found" },
        { status: 404 }
      );
    }

    // Use transaction to ensure all related data is deleted
    await prisma.$transaction(async (tx) => {
      // Delete related payments
      await tx.payment.deleteMany({
        where: { purchaseOrderId: params.id },
      });

      // Delete related attachments
      await tx.pOAttachment.deleteMany({
        where: { purchaseOrderId: params.id },
      });

      // Delete the purchase order
      await tx.purchaseOrder.delete({
        where: { id: params.id },
      });
    });

    return NextResponse.json({
      message: "Purchase order deleted successfully",
      deletedPO: existingPO.poNumber,
    });
  } catch (error) {
    console.error("Error deleting purchase order:", error);

    if (error && typeof error === "object" && "code" in error) {
      if (error.code === "P2025") {
        return NextResponse.json(
          { error: "Purchase order not found" },
          { status: 404 }
        );
      }
    }

    return NextResponse.json(
      { error: "Failed to delete purchase order" },
      { status: 500 }
    );
  }
}
