import { type NextRequest, NextResponse } from "next/server"
import { prisma } from "@/lib/prisma"

interface QuotationItemInput {
  productId: string
  name: string
  description?: string
  quantity: number
  unit?: string
  unitPrice: number
}

interface QuotationInput {
  quoteNo: string
  quoteDate: string
  clientId?: string
  quoteTo: string
  validityDays?: number
  deliveryDays?: string
  discountPercent?: number
  subtotal?: number
  discountAmount?: number
  grandTotal?: number
  message?: string
  items: QuotationItemInput[]
}

export async function POST(request: NextRequest) {
  try {
    const body: QuotationInput = await request.json()

    const { quoteNo, quoteDate, clientId, quoteTo, validityDays, deliveryDays ,discountPercent, subtotal, discountAmount, grandTotal, message, items } =
      body

    // Validate required fields
    if (!quoteNo || !quoteDate || !quoteTo || !items || items.length === 0) {
      return NextResponse.json(
        { error: "Missing required fields: quoteNo, quoteDate, quoteTo, and items are required" },
        { status: 400 },
      )
    }

    const quotation = await prisma.$transaction(async (tx) => {
      return await tx.quotation.create({
        data: {
          quoteNo,
          quoteDate: new Date(quoteDate),
          client: { connect: { id: clientId } }, // <- connect the relation
          quoteTo,
          validityDays: validityDays ?? 15,
          deliveryDays: deliveryDays ?? "Ready Stock",
          discountPercent: discountPercent ?? 0,
          subtotal: subtotal ?? 0,
          discountAmount: discountAmount ?? 0,
          grandTotal: grandTotal ?? 0,
          message: message ?? null,
          status: "pending",
          items: {
            create: items.map((item) => ({
              productId: item.productId,
              name: item.name,
              description: item.description ?? null,
              quantity: item.quantity,
              unit: item.unit ?? "Nos",
              unitPrice: item.unitPrice,
              totalPrice: item.quantity * item.unitPrice,
            })),
          },
        },
        include: {
          items: true,
          client: true, // Include client details if needed
        },
      })
    })

    return NextResponse.json({
      success: true,
      quotation,
      message: "Quotation created successfully",
    })
  } catch (error) {
    console.error("Error creating quotation:", error)

    // Handle unique constraint violation for quoteNo
    if (error instanceof Error && error.message.includes("Unique constraint")) {
      return NextResponse.json(
        { error: "Quote number already exists. Please use a different quote number." },
        { status: 400 },
      )
    }

    return NextResponse.json({ error: "Failed to create quotation. Please try again." }, { status: 500 })
  }
}

export async function GET() {
  try {
    const quotations = await prisma.quotation.findMany({
      include: {
        items: true,
      },
      orderBy: {
        createdAt: "desc",
      },
    })

    return NextResponse.json({ quotations })
  } catch (error) {
    console.error("Error fetching quotations:", error)
    return NextResponse.json({ error: "Failed to fetch quotations" }, { status: 500 })
  }
}
