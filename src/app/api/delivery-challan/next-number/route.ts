// app/api/delivery-challans/next-number/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

// Change 'request' to '_request'
export async function GET(_request: NextRequest) {
  try {
    // Get the current year and month for the challan number format
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0')
    
    // Find the last challan number for the current year-month
    const lastChallan = await prisma.deliveryChallan.findFirst({
      where: {
        challanNumber: {
          startsWith: `DC-${currentYear}${currentMonth}-`
        }
      },
      orderBy: {
        challanNumber: 'desc'
      },
      select: {
        challanNumber: true
      }
    })

    let nextNumber = 1
    
    if (lastChallan) {
      // Extract the sequence number from the last challan
      const lastSequence = lastChallan.challanNumber.split('-')[2]
      if (lastSequence) {
        nextNumber = parseInt(lastSequence) + 1
      }
    }
    
    // Generate the new challan number with leading zeros (4 digits)
    const challanNumber = `DC-${currentYear}${currentMonth}-${String(nextNumber).padStart(4, '0')}`
    
    return NextResponse.json({ challanNumber })
    
  } catch (error) {
    console.error('Error generating challan number:', error)
    
    // Fallback to timestamp-based number if database query fails
    const currentDate = new Date()
    const currentYear = currentDate.getFullYear()
    const currentMonth = String(currentDate.getMonth() + 1).padStart(2, '0')
    const timestamp = Date.now().toString().slice(-4)
    
    const fallbackChallanNumber = `DC-${currentYear}${currentMonth}-${timestamp}`
    
    return NextResponse.json({ 
      challanNumber: fallbackChallanNumber,
      fallback: true 
    })
  }
}