// app/api/delivery-challan/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient, Prisma } from '@prisma/client'

const prisma = new PrismaClient()
interface DeliveryChallanItemUpdate {
  id?: string
  productId: string
  quantity: number | string
  unit: string
  description?: string | null
}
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
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    console.log('Fetching delivery challan with ID:', id)

    const challan = await prisma.deliveryChallan.findUnique({
      where: { id },
      include: {
        client: {
          select: {
            id: true,
            clientName: true,
            phone: true,
            city: true,
            address: true
          }
        },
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
            product: {
              select: {
                id: true,
                name: true,
                productCode: true,
                stockQuantity: true,
                unit: true,
                description: true
              }
            }
          }
        }
      }
    })

    if (!challan) {
      console.log('Delivery challan not found:', id)
      return NextResponse.json(
        { error: 'Delivery challan not found' },
        { status: 404 }
      )
    }

    console.log('Successfully fetched delivery challan:', challan.challanNumber)
    return NextResponse.json(challan)
    
  } catch (error) {
    console.error('Error fetching delivery challan:', error)
    return NextResponse.json(
      { error: 'Failed to fetch delivery challan' },
      { status: 500 }
    )
  }
}

// PUT (update) delivery challan
// PUT (update) delivery challan
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const data = await request.json()

    console.log('=== UPDATE REQUEST START ===')
    console.log('Challan ID:', id)
    console.log('Received data:', JSON.stringify(data, null, 2))

    // Validate required fields
    if (!data.challanNumber) {
      return NextResponse.json(
        { error: 'Challan number is required' },
        { status: 400 }
      )
    }

    if (!data.status) {
      return NextResponse.json(
        { error: 'Status is required' },
        { status: 400 }
      )
    }

    // Check if challan exists
    const existingChallan = await prisma.deliveryChallan.findUnique({
      where: { id },
      include: { items: true }
    })

    if (!existingChallan) {
      console.log('Challan not found:', id)
      return NextResponse.json(
        { error: 'Delivery challan not found' },
        { status: 404 }
      )
    }

    console.log('Existing challan found:', existingChallan.challanNumber)

    // Validate items if provided
    if (data.items && Array.isArray(data.items)) {
      console.log('Validating items, count:', data.items.length)
      
      for (let i = 0; i < data.items.length; i++) {
        const item = data.items[i]
        console.log(`Item ${i}:`, item)
        
        if (!item.productId) {
          return NextResponse.json(
            { error: `Item ${i + 1}: Product is required` },
            { status: 400 }
          )
        }
        
        if (!item.quantity || parseFloat(item.quantity) <= 0) {
          return NextResponse.json(
            { error: `Item ${i + 1}: Valid quantity is required` },
            { status: 400 }
          )
        }

        // Verify product exists
        const product = await prisma.product.findUnique({
          where: { id: item.productId }
        })

        if (!product) {
          return NextResponse.json(
            { error: `Item ${i + 1}: Product not found` },
            { status: 400 }
          )
        }
      }
    }

    // Update in a transaction
    console.log('Starting transaction...')
    const updatedChallan = await prisma.$transaction(async (tx) => {
      // Handle items update if provided
      if (data.items && Array.isArray(data.items)) {
        console.log('Deleting existing items...')
        
        // Delete all existing items
        const deleteResult = await tx.deliveryChallanItem.deleteMany({
          where: { deliveryChallanId: id }
        })
        console.log('Deleted items count:', deleteResult.count)

        // Create new items
        if (data.items.length > 0) {
          console.log('Creating new items...')
          
          const itemsToCreate = data.items.map((item: DeliveryChallanItemUpdate) => {
            const itemData = {
              deliveryChallanId: id,
              productId: item.productId,
              quantity: parseFloat(item.quantity),
              unit: item.unit || 'PCS',
              unitPrice: 0,
              totalPrice: 0,
              description: item.description || null
            }
            console.log('Item to create:', itemData)
            return itemData
          })

          const createResult = await tx.deliveryChallanItem.createMany({
            data: itemsToCreate
          })
          console.log('Created items count:', createResult.count)
        }
      }

      // Prepare update data
      console.log('Updating challan record...')
      const updateData: Prisma.DeliveryChallanUpdateInput = {
        challanNumber: data.challanNumber,
        status: data.status,
        dispatchMethod: data.dispatchMethod,
        deliveryAddress: data.deliveryAddress,
        deliveredBy: data.deliveredBy || null,
        receivedBy: data.receivedBy || null,
        deliveryTime: data.deliveryTime || null,
        referenceNumber: data.referenceNumber || null,
        orderNumber: data.orderNumber || null,
        totalQuantity: data.totalQuantity || 0
      }

      // Handle optional date fields
      if (data.challanDate) {
        updateData.challanDate = new Date(data.challanDate)
      }
      if (data.deliveryDate) {
        updateData.deliveryDate = new Date(data.deliveryDate)
      }
      if (data.orderDate) {
        updateData.orderDate = new Date(data.orderDate)
      }
      if (data.dispatchDate) {
        updateData.dispatchDate = new Date(data.dispatchDate)
      }

      // Handle purchaseOrderId - check if field exists in schema
      if (data.hasOwnProperty('purchaseOrderId')) {
        updateData.purchaseOrderId = data.purchaseOrderId || null
      }

      console.log('Update data:', JSON.stringify(updateData, null, 2))

      // Update the main challan
      const updated = await tx.deliveryChallan.update({
        where: { id },
        data: updateData,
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
                  productCode: true,
                  stockQuantity: true,
                  unit: true,
                  description: true
                }
              }
            }
          }
        }
      })

      console.log('Challan updated successfully')
      return updated
    })

    console.log('=== UPDATE REQUEST SUCCESS ===')
    return NextResponse.json(updatedChallan)
    
  } catch (error) {
    console.error('=== UPDATE REQUEST FAILED ===')
    console.error('Error type:', error?.constructor?.name)
    console.error('Error message:', error instanceof Error ? error.message : 'Unknown error')
    console.error('Full error:', error)
    
    // Check for Prisma-specific errors
    if (error instanceof Error) {
      if (error.message.includes('Unknown field')) {
        return NextResponse.json(
          { 
            error: 'Database schema mismatch',
            details: error.message
          },
          { status: 500 }
        )
      }
      
      if (error.message.includes('Foreign key constraint')) {
        return NextResponse.json(
          { 
            error: 'Related record not found',
            details: error.message
          },
          { status: 400 }
        )
      }
    }
    
    return NextResponse.json(
      { 
        error: 'Failed to update delivery challan',
        details: error instanceof Error ? error.message : 'Unknown error',
        type: error?.constructor?.name || 'Unknown'
      },
      { status: 500 }
    )
  }
}

// DELETE delivery challan
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    console.log('Deleting delivery challan:', id)

    // Check if challan exists
    const existingChallan = await prisma.deliveryChallan.findUnique({
      where: { id }
    })

    if (!existingChallan) {
      return NextResponse.json(
        { error: 'Delivery challan not found' },
        { status: 404 }
      )
    }

    // Delete in transaction (items first, then challan)
    await prisma.$transaction(async (tx) => {
      // Delete all items first
      await tx.deliveryChallanItem.deleteMany({
        where: { deliveryChallanId: id }
      })
      
      // Then delete the challan
      await tx.deliveryChallan.delete({
        where: { id }
      })
    })

    console.log('Successfully deleted delivery challan:', existingChallan.challanNumber)
    return NextResponse.json({ 
      message: 'Delivery challan deleted successfully',
      id: id 
    })
    
  } catch (error) {
    console.error('Error deleting delivery challan:', error)
    return NextResponse.json(
      { error: 'Failed to delete delivery challan' },
      { status: 500 }
    )
  }
}