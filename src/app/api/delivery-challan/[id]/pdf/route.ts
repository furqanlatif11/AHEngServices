import { NextRequest, NextResponse } from "next/server";
import {
  PrismaClient,
  DeliveryChallan,
  DeliveryChallanItem,
  Client,
  Product,
} from "@prisma/client";

const prisma = new PrismaClient();

// Define the complete type for the challan with all relations
type DeliveryChallanWithRelations = DeliveryChallan & {
  client: Client | null;
  purchaseOrder: {
    id: string;
    poNumber: string;
    poDate: Date;
    grandTotal: number;
  } | null;
  quotation: {
    id: string;
    quoteNo: string;
    quoteDate: Date;
    grandTotal: number;
  } | null;
  items: (DeliveryChallanItem & {
    product: Product;
  })[];
};

// ✅ Change params type to Promise
export async function GET(
  request: NextRequest,
  context: { params: Promise<{ id?: string | string[] | undefined }> } // match Next generated
) {
  try {
    // params is a Promise in the generated types; await it to get the real params object
    const resolvedParams = await context.params;
    const rawId = resolvedParams?.id;
    const id = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!id) {
      return NextResponse.json({ error: "Missing id" }, { status: 400 });
    }
    const challan = await prisma.deliveryChallan.findUnique({
      where: { id },
      include: {
        client: true,
        purchaseOrder: {
          select: {
            id: true,
            poNumber: true,
            poDate: true,
            grandTotal: true,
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
            product: true,
          },
        },
      },
    });

    if (!challan) {
      return NextResponse.json(
        { error: "Delivery challan not found" },
        { status: 404 }
      );
    }

    const pdfContent = generateDeliveryChallanPDF(challan);

    return new NextResponse(new Uint8Array(pdfContent), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="delivery-challan-${challan.challanNumber}.pdf"`,
      },
    });
  } catch (error) {
    console.error("[v0] Error generating delivery challan PDF:", error);
    return NextResponse.json(
      { error: "Failed to generate PDF" },
      { status: 500 }
    );
  }
}

// Helper function to generate PDF content with proper typing
function generateDeliveryChallanPDF(
  challan: DeliveryChallanWithRelations
): Buffer {
  // Calculate total value
  const totalValue = challan.items.reduce(
    (sum: number, item: DeliveryChallanItem & { product: Product }) => {
      return sum + Number(item.totalPrice);
    },
    0
  );

  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Delivery Challan - ${challan.challanNumber}</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; }
        .header { text-align: center; margin-bottom: 30px; }
        .info-section { margin-bottom: 20px; }
        .table { width: 100%; border-collapse: collapse; margin-top: 20px; }
        .table th, .table td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        .table th { background-color: #f2f2f2; }
        .total-row { font-weight: bold; background-color: #f9f9f9; }
      </style>
    </head>
    <body>
      <div class="header">
        <h1>DELIVERY CHALLAN</h1>
        <h2>${challan.challanNumber}</h2>
      </div>
      
      <div class="info-section">
        <p><strong>Date:</strong> ${new Date(
          challan.challanDate
        ).toLocaleDateString()}</p>
        <p><strong>Client:</strong> ${challan.clientName}</p>
        <p><strong>Delivery Address:</strong> ${challan.deliveryAddress}</p>
        <p><strong>Dispatch Method:</strong> ${challan.dispatchMethod}</p>
        ${
          challan.purchaseOrder
            ? `<p><strong>PO Number:</strong> ${challan.purchaseOrder.poNumber}</p>`
            : ""
        }
      </div>

      <table class="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Description</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Unit Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${challan.items
            .map(
              (item: DeliveryChallanItem & { product: Product }) => `
            <tr>
              <td>${item.product.name}</td>
              <td>${item.description || "-"}</td>
              <td>${item.quantity}</td>
              <td>${item.unit}</td>
              <td>${Number(item.unitPrice).toFixed(2)}</td>
              <td>${Number(item.totalPrice).toFixed(2)}</td>
            </tr>
          `
            )
            .join("")}
        </tbody>
        <tfoot>
          <tr class="total-row">
            <td colspan="5">Total Items: ${challan.totalQuantity}</td>
            <td>${totalValue.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
      
      <div style="margin-top: 50px;">
        <div style="float: left; width: 45%;">
          <p>Delivered By: ${challan.deliveredBy || "_________________"}</p>
          <p>Signature: ___________________</p>
          <p>Date: ______________________</p>
        </div>
        <div style="float: right; width: 45%;">
          <p>Received By: ${challan.receivedBy || "_________________"}</p>
          <p>Signature: ___________________</p>
          <p>Date: ______________________</p>
        </div>
        <div style="clear: both;"></div>
      </div>
    </body>
    </html>
  `;

  // In a real implementation, you would convert this HTML to PDF
  // For now, returning the HTML as a placeholder
  return Buffer.from(htmlContent);
}
