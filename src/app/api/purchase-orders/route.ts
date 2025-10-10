import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import type { PurchaseOrderStatus, PaymentTerm, PaymentMode } from "@prisma/client";

// Type definitions for request body
interface PaymentData {
  paymentTerm: PaymentTerm;
  mode: PaymentMode;
  referenceNumber?: string | null;
  amount: number;
  paymentDate?: string | Date;
}

interface CreatePORequest {
  poNumber: string;
  poDate?: string;
  referenceQuoteId?: string | null;
  clientId: string;
  subTotal: number;
  gst: number;
  grandTotal: number;
  status?: PurchaseOrderStatus;
  attachments?: string[];
  payments?: PaymentData[];
}

// GET all Purchase Orders
export async function GET() {
  try {
    const purchaseOrders = await prisma.purchaseOrder.findMany({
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
            createdAt: 'desc',
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
    
    return NextResponse.json(purchaseOrders);
  } catch (error) {
    console.error("Error fetching purchase orders:", error);
    return NextResponse.json(
      { error: "Failed to fetch purchase orders" }, 
      { status: 500 }
    );
  }
}

// Validation helper functions
const validatePaymentTerm = (term: string): term is PaymentTerm => {
  return ['FULL_ADVANCE', 'HALF_ADVANCE', 'AFTER_DELIVERY', 'CUSTOM'].includes(term);
};

const validatePaymentMode = (mode: string): mode is PaymentMode => {
  return ['ONLINE', 'CHEQUE', 'CASH'].includes(mode);
};

const validatePOStatus = (status: string): status is PurchaseOrderStatus => {
  return ['PENDING', 'APPROVED', 'REJECTED', 'COMPLETED'].includes(status);
};

// CREATE Purchase Order
export async function POST(req: Request) {
  try {
    const body: CreatePORequest = await req.json();
    const {
      poNumber,
      poDate,
      referenceQuoteId,
      clientId,
      subTotal,
      gst,
      grandTotal,
      status = "PENDING",
      attachments = [],
      payments = [],
    } = body;

    // Validate required fields
    if (!poNumber?.trim()) {
      return NextResponse.json(
        { error: "PO Number is required" }, 
        { status: 400 }
      );
    }

    if (!clientId?.trim()) {
      return NextResponse.json(
        { error: "Client ID is required" }, 
        { status: 400 }
      );
    }

    // Validate numeric fields
    const numericSubTotal = Number(subTotal);
    const numericGst = Number(gst);
    const numericGrandTotal = Number(grandTotal);

    if (isNaN(numericSubTotal) || numericSubTotal < 0) {
      return NextResponse.json(
        { error: "Valid subtotal is required" }, 
        { status: 400 }
      );
    }

    if (isNaN(numericGst) || numericGst < 0) {
      return NextResponse.json(
        { error: "Valid GST amount is required" }, 
        { status: 400 }
      );
    }

    if (isNaN(numericGrandTotal) || numericGrandTotal <= 0) {
      return NextResponse.json(
        { error: "Valid grand total is required" }, 
        { status: 400 }
      );
    }

    // Validate status
    if (!validatePOStatus(status)) {
      return NextResponse.json(
        { error: "Invalid purchase order status" }, 
        { status: 400 }
      );
    }

    // Validate payments if provided
    for (let i = 0; i < payments.length; i++) {
      const payment = payments[i];
      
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

      // Reference number validation for non-cash payments
      if (payment.mode !== "CASH" && (!payment.referenceNumber?.trim())) {
        return NextResponse.json(
          { error: `Reference number is required for ${payment.mode} payment ${i + 1}` }, 
          { status: 400 }
        );
      }
    }

    // Check if PO number already exists
    const existingPO = await prisma.purchaseOrder.findUnique({
      where: { poNumber: poNumber.trim() },
      select: { id: true },
    });

    if (existingPO) {
      return NextResponse.json(
        { error: "PO Number already exists" }, 
        { status: 400 }
      );
    }

    // Verify client exists
    const clientExists = await prisma.client.findUnique({
      where: { id: clientId },
      select: { id: true },
    });

    if (!clientExists) {
      return NextResponse.json(
        { error: "Client not found" }, 
        { status: 400 }
      );
    }

    // Verify reference quote exists (if provided)
    if (referenceQuoteId) {
      const quoteExists = await prisma.quotation.findUnique({
        where: { id: referenceQuoteId },
        select: { id: true },
      });

      if (!quoteExists) {
        return NextResponse.json(
          { error: "Reference quotation not found" }, 
          { status: 400 }
        );
      }
    }

    // Create the purchase order with all related data
    const newPO = await prisma.purchaseOrder.create({
      data: {
        poNumber: poNumber.trim(),
        poDate: poDate ? new Date(poDate) : new Date(),
        referenceQuoteId: referenceQuoteId || null,
        clientId,
        subTotal: numericSubTotal,
        gst: numericGst,
        grandTotal: numericGrandTotal,
        status: status as PurchaseOrderStatus,
        // Create attachments
        attachments: attachments.length > 0 ? {
          
          create: attachments.map((url: string) => ({
            url: url.trim(),
            filename: url.split('/').pop() || 'attachment', // Use URL part as filename if name not provided
          })),
        } : undefined,
        // Create payments
        payments: payments.length > 0 ? {
          create: payments.map((payment: PaymentData) => ({
            paymentTerm: payment.paymentTerm,
            mode: payment.mode,
            referenceNumber: payment.referenceNumber?.trim() || null,
            amount: Number(payment.amount),
            paymentDate: payment.paymentDate ? new Date(payment.paymentDate) : new Date(),
          })),
        } : undefined,
      },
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
        },
      },
    });

    return NextResponse.json(newPO, { status: 201 });
  } catch (error) {
    console.error("Error creating purchase order:", error);
    
    // Handle Prisma specific errors
    if (error && typeof error === 'object' && 'code' in error) {
      switch (error.code) {
        case 'P2002':
          return NextResponse.json(
            { error: "PO Number already exists" }, 
            { status: 400 }
          );
        case 'P2003':
          return NextResponse.json(
            { error: "Invalid client or quotation reference" }, 
            { status: 400 }
          );
        case 'P2025':
          return NextResponse.json(
            { error: "Referenced record not found" }, 
            { status: 404 }
          );
        default:
          console.error(`Prisma error code: ${error.code}`);
          return NextResponse.json(
            { error: "Database error occurred" }, 
            { status: 500 }
          );
      }
    }

    return NextResponse.json(
      { error: "Failed to create purchase order" }, 
      { status: 500 }
    );
  }
}