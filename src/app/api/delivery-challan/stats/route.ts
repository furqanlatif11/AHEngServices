import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
// app/api/delivery-challans/stats/route.ts
export async function GET() {
  try {
    const [
      totalChallans,
      pendingChallans,
      inTransitChallans,
      deliveredChallans,
      recentChallans
    ] = await Promise.all([
      prisma.deliveryChallan.count(),
      prisma.deliveryChallan.count({ where: { status: 'PENDING' } }),
      prisma.deliveryChallan.count({ where: { status: 'IN_TRANSIT' } }),
      prisma.deliveryChallan.count({ where: { status: 'DELIVERED' } }),
      prisma.deliveryChallan.findMany({
        take: 5,
        orderBy: { createdAt: 'desc' },
        include: {
          client: { select: { clientName: true } }
        }
      })
    ])

    const stats = {
      total: totalChallans,
      pending: pendingChallans,
      inTransit: inTransitChallans,
      delivered: deliveredChallans,
      recent: recentChallans
    }

    return NextResponse.json(stats)
  } catch (error) {
    console.error('Error fetching delivery challan stats:', error)
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    )
  }
}