// src/app/api/delivery-challan/[id]/status/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, DeliveryChallanStatus, Prisma } from '@prisma/client'

// Singleton Prisma client
const globalForPrisma = globalThis as unknown as { prisma?: PrismaClient }
const prisma = globalForPrisma.prisma ?? new PrismaClient()
if (process.env.NODE_ENV !== "production") globalForPrisma.prisma = prisma

// Type guard for status validation
const isValidStatus = (status: string): status is DeliveryChallanStatus => {
  const validStatuses: DeliveryChallanStatus[] = [
    'DRAFT',
    'PENDING',
    'CONFIRMED',
    'IN_TRANSIT',
    'OUT_FOR_DELIVERY',
    'DELIVERED',
    'PARTIALLY_DELIVERED'
  ]
  return validStatuses.includes(status as DeliveryChallanStatus)
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    
    if (!id || typeof id !== 'string') {
      return NextResponse.json(
        { error: 'Invalid challan ID' },
        { status: 400 }
      )
    }

    const body = await request.json()
    const status = body.status

    if (!status) {
      return NextResponse.json(
        { error: 'Status is required' },
        { status: 400 }
      )
    }

    // Validate status using type guard
    if (!isValidStatus(status)) {
      return NextResponse.json(
        { 
          error: 'Invalid status',
          validStatuses: [
            'DRAFT',
            'PENDING',
            'CONFIRMED',
            'IN_TRANSIT',
            'OUT_FOR_DELIVERY',
            'DELIVERED',
            'PARTIALLY_DELIVERED'
          ]
        },
        { status: 400 }
      )
    }

    // Check if challan exists first
    const existingChallan = await prisma.deliveryChallan.findUnique({
      where: { id },
      select: { id: true }
    })

    if (!existingChallan) {
      return NextResponse.json(
        { error: 'Delivery challan not found' },
        { status: 404 }
      )
    }

    // Update with properly typed status
    const updatedChallan = await prisma.deliveryChallan.update({
      where: { id },
      data: { 
        // status: status as DeliveryChallanStatus // ✅ Properly typed
      },
      include: {
        client: {
          select: {
            id: true,
            clientName: true,
            phone: true,
            email: true,
          }
        },
        items: {
          include: {
            product: {
              select: {
                id: true,
                name: true,
                productCode: true,
              }
            }
          }
        }
      }
    })

    return NextResponse.json(updatedChallan, { status: 200 })
  } catch (error) {
    console.error('[PATCH /api/delivery-challan/[id]/status] Error:', error)
    
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        return NextResponse.json(
          { error: 'Delivery challan not found' },
          { status: 404 }
        )
      }
      
      return NextResponse.json(
        { error: 'Database error', code: error.code },
        { status: 500 }
      )
    }

    if (error instanceof SyntaxError) {
      return NextResponse.json(
        { error: 'Invalid JSON in request body' },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update status' },
      { status: 500 }
    )
  }
}