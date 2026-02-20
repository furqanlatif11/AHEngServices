export interface QuotationItem {
  id: string;
  productId: string;
  name: string;
  description?: string;
  quantity: number;
  unit: string;
  unitPrice: number;
  totalPrice: number;
  // optional serial number (index in the quotation)
  serial?: number;
}

export interface Quotation {
  id: string;
  quoteNo: string;
  quoteDate: string;
  quoteTo: string;
  validityDays?: number;
  deliveryDays?: string;
  discountPercent?: number;
  subtotal?: number;
  discountAmount?: number;
  grandTotal: number;
  message?: string;
  status: string;
  items: QuotationItem[];
  createdAt: string;
}

// utils/quotationCalculations.ts
export function calculateQuotationTotals(items: QuotationItem[], discountPercent: number = 0) {
  const subtotal = items.reduce((sum, item) => sum + item.totalPrice, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const grandTotal = subtotal - discountAmount;
  
  return {
    subtotal,
    discountAmount,
    grandTotal
  };
}
