import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock product data - replace with your actual data source
  const product = {
    id,
    name: `Product ${id}`,
    price: 99.99,
    description: `Description for product ${id}`,
  }

  return NextResponse.json(product)
}

export async function PUT(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const body = await request.json()

  // Mock update logic - replace with your actual update logic
  const updatedProduct = {
    id,
    ...body,
    updatedAt: new Date().toISOString(),
  }

  return NextResponse.json(updatedProduct)
}

export async function DELETE(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params

  // Mock delete logic - replace with your actual delete logic
  return NextResponse.json({
    message: `Product ${id} deleted successfully`,
    deletedId: id,
  })
}
