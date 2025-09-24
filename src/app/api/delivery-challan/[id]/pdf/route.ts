import { NextRequest, NextResponse } from 'next/server'
import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()
// app/api/delivery-challans/[id]/pdf/route.ts
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const challan = await prisma.deliveryChallan.findUnique({
      where: { id: params.id },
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

    if (!challan) {
      return NextResponse.json(
        { error: 'Delivery challan not found' },
        { status: 404 }
      )
    }

    // Here you would generate PDF using a library like puppeteer or jsPDF
    // For now, returning a placeholder response
    
    const pdfContent = generateDeliveryChallanPDF(challan)
    
    return new NextResponse(pdfContent, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="delivery-challan-${challan.challanNumber}.pdf"`
      }
    })
  } catch (error) {
    console.error('Error generating PDF:', error)
    return NextResponse.json(
      { error: 'Failed to generate PDF' },
      { status: 500 }
    )
  }
}

// Helper function to generate PDF content
function generateDeliveryChallanPDF(challan: any): Buffer {
  // This is a placeholder - you would use a proper PDF library here
  // Example with jsPDF or puppeteer to generate actual PDF content
  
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
        <p><strong>Date:</strong> ${new Date(challan.challanDate).toLocaleDateString()}</p>
        <p><strong>Client:</strong> ${challan.clientName}</p>
        <p><strong>Delivery Address:</strong> ${challan.deliveryAddress}</p>
        <p><strong>Dispatch Method:</strong> ${challan.dispatchMethod}</p>
      </div>

      <table class="table">
        <thead>
          <tr>
            <th>Product</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Unit Price</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          ${challan.items.map((item: any) => `
            <tr>
              <td>${item.product.name}</td>
              <td>${item.quantity}</td>
              <td>${item.unit}</td>
              <td>${item.unitPrice.toFixed(2)}</td>
              <td>${item.totalPrice.toFixed(2)}</td>
            </tr>
          `).join('')}
        </tbody>
        <tfoot>
          <tr class="total-row">
            <td colspan="4">Total Items: ${challan.totalQuantity}</td>
            <td>${challan.items.reduce((sum: number, item: any) => sum + item.totalPrice, 0).toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
      
      <div style="margin-top: 50px;">
        <div style="float: left; width: 45%;">
          <p>Delivered By: _________________</p>
          <p>Signature: ___________________</p>
          <p>Date: ______________________</p>
        </div>
        <div style="float: right; width: 45%;">
          <p>Received By: _________________</p>
          <p>Signature: ___________________</p>
          <p>Date: ______________________</p>
        </div>
        <div style="clear: both;"></div>
      </div>
    </body>
    </html>
  `
  
  // In a real implementation, you would convert this HTML to PDF
  // For now, returning the HTML as a placeholder
  return Buffer.from(htmlContent)
}
