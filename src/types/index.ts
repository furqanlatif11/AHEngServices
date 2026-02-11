// src/app/dashboard/delivery-challans/types.ts

export interface DeliveryChallanItem {
  id: string
  productId: string
  quantity: number
  unit: string
  unitPrice: number
  totalPrice: number
  description?: string
  product: {
    id: string
    name: string
    productCode?: string
    stockQuantity: number
    unit?: string
    description?: string
  }
}

export interface Product {
  id: string
  name: string
  unit: string
  productCode?: string
  stockQuantity: number
  description?: string
}

export interface PurchaseOrder {
  id: string
  orderNumber: string
  poNumber: string
  poDate: string
}

export interface EditItem {
  id?: string
  productId: string
  quantity: number
  unit: string
  unitPrice?: number        // ✅ Added
  totalPrice?: number       // ✅ Added
  description?: string
  product?: {               // ✅ Explicit structure
    id: string
    name: string
    productCode?: string
    stockQuantity: number
    unit?: string
    description?: string
  } | null
  isNew?: boolean
}

export interface DeliveryChallan {
  id: string
  challanNumber: string
  challanDate: string
  orderDate?: string
  orderNumber?: string
  referenceNumber?: string
  clientId: string
  clientName: string
  clientContact?: string
  clientAddress?: string
  deliveryAddress: string
  deliveryDate?: string
  deliveryTime?: string
  deliveredBy?: string
  receivedBy?: string
  totalQuantity: number
  status: 'DRAFT' | 'PENDING' | 'CONFIRMED' | 'IN_TRANSIT' | 'OUT_FOR_DELIVERY' | 'DELIVERED' | 'PARTIALLY_DELIVERED'
  dispatchMethod: 'SELF' | 'CARGO' | 'DAEWOO' | 'TCS' | 'CUSTOM_TRANSPORT'
  dispatchDate?: string
  purchaseOrderId?: string
  purchaseOrder?: {
    id: string
    poNumber: string
    poDate: string
  }
  items: DeliveryChallanItem[]
  createdAt: string
  client: {
    id: string
    clientName: string
    phone?: string
    city?: string
  }
}

export const statusColors = {
  DRAFT: 'bg-gray-100 text-gray-800',
  PENDING: 'bg-yellow-100 text-yellow-800',
  CONFIRMED: 'bg-blue-100 text-blue-800',
  IN_TRANSIT: 'bg-purple-100 text-purple-800',
  OUT_FOR_DELIVERY: 'bg-indigo-100 text-indigo-800',
  DELIVERED: 'bg-green-100 text-green-800',
  PARTIALLY_DELIVERED: 'bg-orange-100 text-orange-800'
}

export const dispatchMethodLabels = {
  SELF: 'Self Delivery',
  CARGO: 'Cargo Service',
  DAEWOO: 'Daewoo Express',
  TCS: 'TCS Courier',
  CUSTOM_TRANSPORT: 'Custom Transport'
}

// Export projects types
export * from './projects'
