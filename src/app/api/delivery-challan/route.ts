// app/api/delivery-challans/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, Prisma } from '@prisma/client'

const prisma = new PrismaClient()

// Define interfaces for the request data
interface DeliveryChallanItem {
  productId: string
  quantity: number
  unit: string
  unitPrice: number
  totalPrice: number
  description?: string
}

interface CreateDeliveryChallanData {
  challanNumber: string
  challanDate: string
  orderDate?: string
  orderNumber?: string
  referenceNumber?: string
  purchaseOrderId?: string
  quotationId?: string
  dispatchDate?: string
  dispatchMethod: string
  clientId: string
  clientName: string
  clientContact?: string
  clientAddress?: string
  deliveryAddress: string
  deliveryDate?: string
  deliveryTime?: string
  deliveredBy?: string
  receivedBy?: string
  items: DeliveryChallanItem[]
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    // const status = searchParams.get('status')
    const clientId = searchParams.get('clientId')
    const dateFrom = searchParams.get('dateFrom')
    const dateTo = searchParams.get('dateTo')

    // Use Prisma's type-safe where clause
    const where: Prisma.DeliveryChallanWhereInput = {}
    
    // if (status && status !== 'all') {
    //   where.status = status as Prisma.EnumDeliveryChallanStatusFilter
    // }
    
    if (clientId) {
      where.clientId = clientId
    }
    
    if (dateFrom || dateTo) {
      where.challanDate = {}
      if (dateFrom) where.challanDate.gte = new Date(dateFrom)
      if (dateTo) where.challanDate.lte = new Date(dateTo)
    }

    const challans = await prisma.deliveryChallan.findMany({
      where,
      include: {
        client: true,
        purchaseOrder: {
          select: {
            id: true,
            poNumber: true,
            poDate: true,
            grandTotal: true
          }
        },
        quotation: {
          select: {
            id: true,
            quoteNo: true,
            quoteDate: true,
            grandTotal: true
          }
        },
        items: {
          include: {
            product: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    })

    return NextResponse.json(challans)
  } catch (error) {
    console.error('Error fetching delivery challans:', error)
    return NextResponse.json(
      { error: 'Failed to fetch delivery challans' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const data: CreateDeliveryChallanData = await request.json()

    // Validate required fields
    if (!data.clientId || !data.items || data.items.length === 0) {
      return NextResponse.json(
        { error: 'Client and items are required' },
        { status: 400 }
      )
    }

    // Calculate total quantity with proper typing
    const totalQuantity = data.items.reduce(
      (sum: number, item: DeliveryChallanItem) => sum + item.quantity, 
      0
    )

    const challan = await prisma.deliveryChallan.create({
      data: {
        challanNumber: data.challanNumber,
        challanDate: new Date(data.challanDate),
        orderDate: data.orderDate ? new Date(data.orderDate) : null,
        orderNumber: data.orderNumber,
        referenceNumber: data.referenceNumber,
        purchaseOrderId: data.purchaseOrderId || null,
        quotationId: data.quotationId || null,
        dispatchDate: data.dispatchDate ? new Date(data.dispatchDate) : null,
        // dispatchMethod: data.dispatchMethod,
        clientId: data.clientId,
        clientName: data.clientName,
        clientContact: data.clientContact,
        clientAddress: data.clientAddress,
        deliveryAddress: data.deliveryAddress,
        deliveryDate: data.deliveryDate ? new Date(data.deliveryDate) : null,
        deliveryTime: data.deliveryTime,
        deliveredBy: data.deliveredBy,
        receivedBy: data.receivedBy,
        totalQuantity,
        // status: 'DRAFT',
        items: {
          create: data.items.map((item: DeliveryChallanItem) => ({
            productId: item.productId,
            quantity: item.quantity,
            unit: item.unit,
            unitPrice: item.unitPrice,
            totalPrice: item.totalPrice,
            description: item.description
          }))
        }
      },
      include: {
        client: true,
        purchaseOrder: true,
        quotation: true,
        items: {
          include: {
            product: true
          }
        }
      }
    })

    return NextResponse.json(challan, { status: 201 })
  } catch (error) {
    console.error('Error creating delivery challan:', error)
    return NextResponse.json(
      { error: 'Failed to create delivery challan' },
      { status: 500 }
    )
  }
}