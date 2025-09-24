// app/api/delivery-challans/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const page = parseInt(searchParams.get('page') || '1')
    const limit = parseInt(searchParams.get('limit') || '10')
    const search = searchParams.get('search')
    const status = searchParams.get('status')
    const clientId = searchParams.get('clientId')

    const skip = (page - 1) * limit

    const where: any = {}
    
    if (search) {
      where.OR = [
        { challanNumber: { contains: search, mode: 'insensitive' } },
        { clientName: { contains: search, mode: 'insensitive' } },
        { deliveryAddress: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (status) {
      where.status = status
    }

    if (clientId) {
      where.clientId = clientId
    }

    const [challans, total] = await Promise.all([
      prisma.deliveryChallan.findMany({
        where,
        include: {
          client: {
            select: {
              id: true,
              clientName: true,
              phone: true,
              city: true
            }
          },
          purchaseOrder: {
            select: {
              id: true,
              poNumber: true,
              poDate: true
            }
          },
          items: {
            include: {
              product: {
                select: {
                  id: true,
                  name: true,
                  productCode: true
                }
              }
            }
          },
          _count: {
            select: {
              items: true
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      }),
      prisma.deliveryChallan.count({ where })
    ])

    return NextResponse.json({
      challans,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    })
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
    const data = await request.json()
    
    console.log('Creating delivery challan with data:', JSON.stringify(data, null, 2))

    // Validate required fields
    if (!data.challanNumber) {
      return NextResponse.json(
        { error: 'Challan number is required' },
        { status: 400 }
      )
    }

    if (!data.challanDate) {
      return NextResponse.json(
        { error: 'Challan date is required' },
        { status: 400 }
      )
    }

    if (!data.clientId) {
      return NextResponse.json(
        { error: 'Client ID is required' },
        { status: 400 }
      )
    }

    if (!data.deliveryAddress) {
      return NextResponse.json(
        { error: 'Delivery address is required' },
        { status: 400 }
      )
    }

    if (!data.items || data.items.length === 0) {
      return NextResponse.json(
        { error: 'At least one item is required' },
        { status: 400 }
      )
    }

    // Check if challan number already exists
    const existingChallan = await prisma.deliveryChallan.findUnique({
      where: { challanNumber: data.challanNumber }
    })

    if (existingChallan) {
      return NextResponse.json(
        { error: 'Challan number already exists' },
        { status: 400 }
      )
    }

    // Verify client exists
    const client = await prisma.client.findUnique({
      where: { id: data.clientId }
    })

    if (!client) {
      return NextResponse.json(
        { error: 'Client not found' },
        { status: 400 }
      )
    }

    // Verify all products exist
    const productIds = data.items.map((item: any) => item.productId)
    const products = await prisma.product.findMany({
      where: { id: { in: productIds } }
    })

    if (products.length !== productIds.length) {
      return NextResponse.json(
        { error: 'One or more products not found' },
        { status: 400 }
      )
    }

    // Calculate total quantity
    const totalQuantity = data.items.reduce((sum: number, item: any) => sum + item.quantity, 0)

    // Create delivery challan with items in a transaction
    const deliveryChallan = await prisma.$transaction(async (tx) => {
      return await tx.deliveryChallan.create({
        data: {
          challanNumber: data.challanNumber,
          challanDate: new Date(data.challanDate),
          orderDate: data.orderDate ? new Date(data.orderDate) : null,
          orderNumber: data.orderNumber,
          referenceNumber: data.referenceNumber,
          purchaseOrderId: data.purchaseOrderId || null,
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
          totalQuantity,
          status: 'PENDING',
          items: {
            create: data.items.map((item: any) => ({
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
          purchaseOrder: {
            select: {
              id: true,
              poNumber: true,
              poDate: true,
              grandTotal: true
            }
          },
          items: {
            include: {
              product: true
            }
          }
        }
      })
    })

    console.log('Created delivery challan:', deliveryChallan.id)

    return NextResponse.json(deliveryChallan, { status: 201 })
    
  } catch (error) {
    console.error('Error creating delivery challan:', error)
    return NextResponse.json(
      { 
        error: 'Failed to create delivery challan',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    )
  }
}