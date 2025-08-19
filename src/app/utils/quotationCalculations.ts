// utils/quotationCalculations.ts

import { QuotationItem } from "@/types/quotation";

/**
 * Calculate totals for a quotation
 * @param items - Array of quotation items
 * @param discountPercent - Discount percentage (0-100)
 * @returns Object containing subtotal, discount amount, and grand total
 */
export function calculateQuotationTotals(items: QuotationItem[], discountPercent: number = 0) {
  // Calculate subtotal by summing all item totals
  const subtotal = items.reduce((sum, item) => sum + (item.totalPrice || 0), 0);
  
  // Calculate discount amount
  const discountAmount = (subtotal * discountPercent) / 100;
  
  // Calculate grand total after discount
  const grandTotal = subtotal - discountAmount;
  
  return {
    subtotal: Math.round(subtotal * 100) / 100, // Round to 2 decimal places
    discountAmount: Math.round(discountAmount * 100) / 100,
    grandTotal: Math.round(grandTotal * 100) / 100
  };
}

/**
 * Calculate total price for a single item
 * @param quantity - Item quantity
 * @param unitPrice - Price per unit
 * @returns Total price for the item
 */
export function calculateItemTotal(quantity: number, unitPrice: number): number {
  const total = quantity * unitPrice;
  return Math.round(total * 100) / 100; // Round to 2 decimal places
}

/**
 * Calculate tax amount
 * @param amount - Amount to calculate tax on
 * @param taxPercent - Tax percentage (0-100)
 * @returns Tax amount
 */
export function calculateTax(amount: number, taxPercent: number = 0): number {
  const taxAmount = (amount * taxPercent) / 100;
  return Math.round(taxAmount * 100) / 100;
}

/**
 * Format currency for display
 * @param amount - Amount to format
 * @param currency - Currency symbol (default: 'PKR')
 * @returns Formatted currency string
 */
export function formatCurrency(amount: number, currency: string = 'PKR'): string {
  return `${currency} ${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}

/**
 * Validate quotation data
 * @param items - Array of quotation items
 * @returns Validation result with errors if any
 */
export function validateQuotationItems(items: QuotationItem[]): {
  isValid: boolean;
  errors: string[];
} {
  const errors: string[] = [];

  if (!items || items.length === 0) {
    errors.push("At least one item is required");
    return { isValid: false, errors };
  }

  items.forEach((item, index) => {
    if (!item.description || item.description.trim() === "") {
      errors.push(`Item ${index + 1}: Description is required`);
    }
    
    if (!item.unit || item.unit.trim() === "") {
      errors.push(`Item ${index + 1}: Unit is required`);
    }
    
    if (item.quantity <= 0) {
      errors.push(`Item ${index + 1}: Quantity must be greater than 0`);
    }
    
    if (item.unitPrice < 0) {
      errors.push(`Item ${index + 1}: Unit price cannot be negative`);
    }
  });

  return {
    isValid: errors.length === 0,
    errors
  };
}

/**
 * Calculate quotation validity date
 * @param quoteDate - Quote creation date
 * @param validityDays - Number of days the quote is valid
 * @returns Expiry date
 */
export function calculateValidityDate(quoteDate: string | Date, validityDays: number): Date {
  const date = new Date(quoteDate);
  date.setDate(date.getDate() + validityDays);
  return date;
}

/**
 * Check if quotation is expired
 * @param quoteDate - Quote creation date
 * @param validityDays - Number of days the quote is valid
 * @returns True if expired, false otherwise
 */
export function isQuotationExpired(quoteDate: string | Date, validityDays: number): boolean {
  if (!validityDays || validityDays <= 0) return false;
  
  const expiryDate = calculateValidityDate(quoteDate, validityDays);
  return new Date() > expiryDate;
}

/**
 * Generate quote number
 * @param prefix - Quote number prefix (default: 'QT')
 * @param date - Quote date (default: current date)
 * @param sequence - Sequence number
 * @returns Generated quote number
 */
export function generateQuoteNumber(
  prefix: string = 'QT', 
  date: Date = new Date(), 
  sequence: number = 1
): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const sequenceStr = String(sequence).padStart(4, '0');
  
  return `${prefix}-${year}${month}-${sequenceStr}`;
}

/**
 * Calculate percentage change between two amounts
 * @param oldAmount - Previous amount
 * @param newAmount - Current amount
 * @returns Percentage change
 */
export function calculatePercentageChange(oldAmount: number, newAmount: number): number {
  if (oldAmount === 0) return newAmount > 0 ? 100 : 0;
  
  const change = ((newAmount - oldAmount) / oldAmount) * 100;
  return Math.round(change * 100) / 100;
}

/**
 * Calculate profit margin
 * @param sellingPrice - Selling price
 * @param costPrice - Cost price
 * @returns Profit margin percentage
 */
export function calculateProfitMargin(sellingPrice: number, costPrice: number): number {
  if (sellingPrice === 0) return 0;
  
  const profit = sellingPrice - costPrice;
  const margin = (profit / sellingPrice) * 100;
  return Math.round(margin * 100) / 100;
}

/**
 * Update quotation items with calculated totals
 * @param items - Array of quotation items
 * @returns Updated items with calculated total prices
 */
export function updateItemTotals(items: QuotationItem[]): QuotationItem[] {
  return items.map(item => ({
    ...item,
    totalPrice: calculateItemTotal(item.quantity, item.unitPrice)
  }));
}

/**
 * Create a complete quotation calculation object
 * @param items - Array of quotation items
 * @param discountPercent - Discount percentage
 * @param taxPercent - Tax percentage (optional)
 * @returns Complete calculation breakdown
 */
export function calculateCompleteQuotation(
  items: QuotationItem[], 
  discountPercent: number = 0,
  taxPercent: number = 0
) {
  const updatedItems = updateItemTotals(items);
  const { subtotal, discountAmount, grandTotal: totalAfterDiscount } = calculateQuotationTotals(updatedItems, discountPercent);
  const taxAmount = calculateTax(totalAfterDiscount, taxPercent);
  const finalTotal = totalAfterDiscount + taxAmount;
  
  return {
    items: updatedItems,
    subtotal,
    discountPercent,
    discountAmount,
    taxPercent,
    taxAmount,
    totalAfterDiscount,
    finalTotal: Math.round(finalTotal * 100) / 100,
    itemCount: items.length,
    totalQuantity: items.reduce((sum, item) => sum + item.quantity, 0)
  };
}